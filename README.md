# asc-layout-patch

对assemblyscript compiler的内存布局功能的代码修改器

## 为什么要修改代码实现

虽然官方留了assemblyscript/transform可以在几个阶段对代码的源文件操作、ast树、编译后扁平化前的wasm模型添加中间件，但关于内存布局相关的内容根本没有暴露多少接口，
虽然要修改的核心代码只有8行但在能接触到的方法上下都还有100多行，所以对特定函数toString后重新编译的方法基本行不通，而且我不熟悉TypeScript构建流程，所以就直接修改打包后`dist/assemblyscript.js`了。

## 变更

添加了位于layout命名空间下的多个用于类和类字段的内存布局相关装饰器。
类型定义见 [./index.d.ts](./index.d.ts)

## 可以做什么？

现在可以添加装饰器通过修改类的内存布局实现：

- [X] 紧凑内存（主要是未对齐内存访问）
- [X] 内存重叠（仿rust union）
- [X] 字段任意大小填充
- [X] 子类内联嵌套（不保存指针而是保存值，尝试获取字段不会访问内存而是计算父类指针偏移量使返回的类实例引用的内存在父类内存范围内，尝试写入会进行内存拷贝）
- [X] 字段指定任意偏移量（托管对象可通过负偏移读取托管头字段）

短期内无法实现：

- [ ] 多返回值，允许直接将值保存在多个local或global寄存器中（只给编译器开一两个洞根本实现不了）
- [ ] 静态类型元组（大概要在预编译上加个语法糖）

## 使用例

```ts
@unmanaged
class A{
  foo!:i32
  bar!:i32
}
export const assertSimple=+(offsetof<A>('foo')==0)&+(offsetof<A>('bar')==4)
// &&不支持编译期计算所以用&

@unmanaged
class AutoAlign{
  u!:u8
  s!:u16
  i!:i32
}
export const assertAutoAlign=1
&+(offsetof<AutoAlign>('u')==0)
&+(offsetof<AutoAlign>('s')==2)
&+(offsetof<AutoAlign>('i')==4)
&+(offsetof<AutoAlign>()==2+2+4)

@unmanaged
@layout.pack
class Pack{
  u!:u8
  s!:u16
  i!:i32
}
export const assertPack=1
&+(offsetof<Pack>('u')==0)
&+(offsetof<Pack>('s')==1)
&+(offsetof<Pack>('i')==3)
&+(offsetof<Pack>()==1+2+4)

@unmanaged
class Emd{
  @layout.embed
  a!:A
  @layout.embed
  b!:A
}
export const assertEmd=offsetof<Emd>('b')==offsetof<A>()

@unmanaged
@layout.union
class Uni{
  a!:i32
  u!:u8
  p!:A
}
export const assertUni=+(offsetof<Uni>('u')==0)&+(offsetof<Uni>('p')==0)
&+(offsetof<Uni>()==4/*Math.max(sizeof<A>(),sizeof<u8>(),sizeof<i32>())*/)

@unmanaged
class Rest{
  a1!:i32
  @layout.offset(0)
  b1!:i32
  c1!:i32
  @layout.padding(0)
  d1!:i32
  e1!:i32
  @layout.offsetReset(0)
  a2!:i32
  b2!:u8
  @layout.align(1)
  c2!:i32
}
export const flag:i32=1
,assertOffset=offsetof<Rest>('b1')==0
,assertOffsetNext=offsetof<Rest>('c1')==8
,assertPadding=+(offsetof<Rest>('d1')==12)&+(offsetof<Rest>('e1')==12)
,assertPadTo=+(offsetof<Rest>('a2')==0)&+(offsetof<Rest>('b2')==4)
,assertAlign=offsetof<Rest>('c2')==5
```

## 实现原理

找到内存布局相关代码

```ts
  // resolver.ts:3540
  if (needsLayout) {
    let byteSize = fieldType.byteSize;
    assert(isPowerOf2(byteSize));
    let mask = byteSize - 1;
    if (memoryOffset & mask) memoryOffset = (memoryOffset | mask) + 1;
    boundInstance.memoryOffset = memoryOffset;
    memoryOffset += byteSize;
  }
```

找到字段内建访问器的构建方法

```ts
  // compiler.ts:1819
  /** Makes a built-in getter of a property that is a field. */
  private makeBuiltinFieldGetter(property: Property): FunctionRef {
    let getterInstance = assert(property.getterInstance);
    let module = this.module;
    let valueType = property.type;
    let valueTypeRef = valueType.toRef();
    let thisTypeRef = this.options.sizeTypeRef;
    getterInstance.set(CommonFlags.Compiled);
    let body = module.load(valueType.byteSize, valueType.isSignedIntegerValue,
      module.local_get(0, thisTypeRef),
      valueTypeRef, property.memoryOffset
    );
    let flowBefore = this.currentFlow;
    let flow = getterInstance.flow;
    this.currentFlow = flow;
    if (property.is(CommonFlags.DefinitelyAssigned) && valueType.isReference && !valueType.isNullableReference) {
      body = this.makeRuntimeNonNullCheck(body, valueType, getterInstance.identifierNode);
    }
    this.currentFlow = flowBefore;
    return module.addFunction(
      getterInstance.internalName,
      thisTypeRef,
      valueTypeRef,
      typesToRefs(getterInstance.getNonParameterLocalTypes()),
      body
    );
  }

  /** Makes a built-in setter of a property that is a field. */
  private makeBuiltinFieldSetter(property: Property): FunctionRef {
    let setterInstance = assert(property.setterInstance);
    let module = this.module;
    let valueType = property.type;
    let thisTypeRef = this.options.sizeTypeRef;
    let valueTypeRef = valueType.toRef();
    // void(this.field = value)
    let bodyExpr = module.store(valueType.byteSize,
      module.local_get(0, thisTypeRef),
      module.local_get(1, valueTypeRef),
      valueTypeRef, property.memoryOffset
    );
    if (valueType.isManaged) {
      let parent = setterInstance.parent;
      assert(parent.kind == ElementKind.Class);
      if ((<Class>parent).type.isManaged) {
        let linkInstance = this.program.linkInstance;
        this.compileFunction(linkInstance);
        bodyExpr = module.block(null, [
          bodyExpr,
          module.call(linkInstance.internalName, [
            module.local_get(0, thisTypeRef),
            module.local_get(1, valueTypeRef),
            module.i32(0)
          ], TypeRef.None)
        ], TypeRef.None);
      }
    }
    setterInstance.set(CommonFlags.Compiled);
    return module.addFunction(
      setterInstance.internalName,
      createType([ thisTypeRef, valueTypeRef ]),
      TypeRef.None,
      null,
      bodyExpr
    );
  }
```

最后是类型定义，只要在`dist/assemblyscript.generated.d.ts`9152行代码中搜索到装饰器的访问字段就好了

最后利用`.memoryOffset=`、`+=`、`addAlignedMemorySegment`等不会被打包构建时重命名的特征定位对应函数直接二进制覆写，用空格填充修改后的代码和修改前的长度对齐，在非字段处截断，具体功能追加到文件末尾用函数声明自动提升，修改处只需要传入上下文就保持比修改前更小的代码长度（且不使用eval），代码和源映射就都能正常运行了。
