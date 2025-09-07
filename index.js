// for(var fs=require('fs')
// ,u=fs.readFileSync(require.resolve('assemblyscript/transform').replace('transform.cjs','assemblyscript.js'))
// ,search=Buffer.from('.memoryOffset=')
// .end='}'.charCodeAt(0)
// ,ptr=-1,endptr=0
// ;ptr=u.indexOf(search,ptr+1),u.subarray(ptr+search.length,endptr=u.indexOf(end,ptr+search.length)).indexOf('+');){
//   if(ptr<0){throw new Error(`can't find the assemblyscript compiler source code entry.`)}
// }
// 'if(F){let V=k.byteSize;assert(gt(V));let K=V-1;o&K&&(o=(o|K)+1),I.memoryOffset=o,o+=V}'
// 'S.instance=I,e.add(S.name,S);let B=assert(S.fieldDeclaration).type;B&&this.program.checkTypeSupported(k,B)}}'
// 'else e.add(S.name,S);break}default:assert(!1)}x.is(128)||a.del'

// 259420
var _
,fs=require('fs')
,{console}=require('console')
,{Buffer}=require('node:buffer')
,modulepath=__dirname+'/lib/as.mjs'

if(1){
// if(!fs.existsSync(modulepath)){
  u=fs.readFileSync(require.resolve('assemblyscript/transform').replace('transform.cjs','asc.js'))
  code=Buffer.from('from"assemblyscript"')
  u.write(`from"assemblyscript"`,u.indexOf(code))
  u.write(`from"./as.mjs"      `,u.indexOf(code))
  fs.writeFileSync(
    __dirname+'/lib/asc.mjs',u
  )
  var _
  ,code=Buffer.from('if(F){let V=k.byteSize;assert(gt(V));let K=V-1;o&K&&(o=(o|K)+1),I.memoryOffset=o,o+=V}')
  ,u=fs.readFileSync(require.resolve('assemblyscript/transform').replace('transform.cjs','assemblyscript.js'))
  ,ptr=u.indexOf(code)
  ;u.subarray(ptr,u.indexOf)
  // ;console.log(code.length)
  // throw 42;
  // ;u.write(`if(F){let V=k.byteSize;assert(gt(V));let K=V-1;o&K&&(o=(o|K)+1),I.memoryOffset=o,o+=V}`,ptr,'utf8')
  ;u.write(`if(F){let V=k.byteSize,K=V-1;assert(gt(V)),[I.memoryOffset,o]=_res_hk(o,K,V,S,I     )}`,ptr,'utf8')
  // ;u.write(`if(F){let V=k.byteSize,K=V-1;o&K&&(o=(o|K)+1),I.memoryOffset=o,o+=V,_ct=_=>eval(_)   }`,ptr,'utf8')

  // ;code=Buffer.from('e,s=e.type,a=s.toRef(),l=this.options.sizeTypeRef;r.set(8388608);let o=n.load(s.byteSize,s.isSignedIntegerValue,n.local_get(0,l),a,e.memoryOffset),p=this.currentFlow,c=r.flow;return this.currentFlow=c,e.is(16384)&&s.isReference&&!s.isNullableReference&&(o=')
  // ;code=Buffer.from(';r.set(8388608);let o=n.load(s.byteSize,s.isSignedIntegerValue,n.local_get(0,l),a,e.memoryOffset),p=this.currentFlow,c=r.flow;')
  ;code=Buffer.from('}makeBuiltinFieldGetter(e){let r=assert(e.getterInstance),n=this.module')
  ;ptr=u.indexOf(code)
  ;u.write(`
}makeBuiltinFieldGetter(e){
  let r=assert(e.getterInstance),n=this.module,s=e.type,a=s.toRef(),l=this.options.sizeTypeRef;
  r.set(8388608);let o=_cmp_hk_getter(n,s,a,e,l,this),p=this.currentFlow,c=r.flow;
  return this.currentFlow=c,n.uncheck||e.is(16384)&&s.isReference&&!s.isNullableReference&&(
    o=this.makeRuntimeNonNullCheck(o,s,r.identifierNode)
  ),this.currentFlow=p,n.addFunction(r.internalName,l,a,Er(r.getNonParameterLocalTypes()),o)
}makeBuiltinFieldSetter(e){
  let r=assert(e.setterInstance),n=this.module,s=e.type,a=this.options.sizeTypeRef,l=s.toRef()
  ,o=_cmp_hk_setter(assert,s,n,a,L,this,r,l,e);
  return r.set(8388608),n.addFunction(r.internalName,Ke([a,l]),L.None,null,o)
}addAlignedMemorySegment(e,r=16){assert(gt(r));let n=
`.replace(/\n\s*/g,'').padEnd(1024-8,' '),ptr,'utf8')
  ;fs.writeFileSync(modulepath,u)
  ;fs.appendFileSync(modulepath,`
  ${function _cmp_hk_getter(n,s,a,e,l,t){
    // return n.load(s.byteSize,s.isSignedIntegerValue,n.local_get(0,l),a,e.memoryOffset)
    // console.error(...e.declaration.decorators)
    var d,o
    n.uncheck=!1
    for(d of e.declaration.decorators||[])
      if(d.decoratorKind===0&&d.name.expression.text==='layout')
        switch(d.name.property.text){
          case'embed':
            n.uncheck=!0;
            return t.makeAdd(n.local_get(0,l),n.i32(e.memoryOffset),{kind:0});
          case'uncheck':
            n.uncheck=!0;
        }
    return n.load(s.byteSize,s.isSignedIntegerValue,n.local_get(0,l),a,e.memoryOffset);
  }}${function _cmp_hk_setter(assert,s,n,a,L,t,r,l,e){
    // console.log({assert,s,n,a,L,r,l,e});
    // console.log(...e.prototype?.fieldDeclaration?.decorators||[])
    var uncheck=!1,d
    for(d of e.prototype?.fieldDeclaration?.decorators||[])
      if(d.decoratorKind===0&&d.name.expression.text==='layout'){
        switch(d.name.property.text){
          case'embed':
            o=n.memory_copy(
              t.makeAdd(n.local_get(0,a),n.i32(e.memoryOffset),{kind:0}),
              n.local_get(1,l),
              n.i32(s.getClass()?.nextMemoryOffset|0)
            );
            return o
          case'uncheck':
            uncheck=!0;
        }
      }

    //   if((e.prototype?.fieldDeclaration?.decorators||[]).some(
    //   e=>e.decoratorKind===0&&e.name.expression.text==='layout'&&(e.name.property.text==='embed')
    // )){
    //   // if((e.fieldDeclaration?.decorators||[]).some(e=>e.name.text.startsWith('layout.embed'))){
    //   // memory_copy(dest: ExpressionRef, source: ExpressionRef, size: ExpressionRef, destName?: string, sourceName?: string): ExpressionRef;
    // }
    var o=n.store(s.byteSize,n.local_get(0,a),n.local_get(1,l),l,e.memoryOffset);
    if(s.isManaged){let p=r.parent;
      if(assert(p.kind==7),p.type.isManaged&&!uncheck){
        let c=t.program.linkInstance;
        t.compileFunction(c),o=n.block(null,[
          o,n.call(c.internalName,[
            n.local_get(0,a),n.local_get(1,l),n.i32(0)
          ],L.None)
        ],L.None)
      }
    }return o
  }}${function _res_hk(o,K,V,S,I){
    var align=(o,V)=>o&V-1?(o|V-1)+1:o,layout={
      ptr:o,size:V,align:V,
      offset:o,padding:V,
      autoNext:!0,next:align(o,V)+V
    },e
    console.error(S.internalName,layout.offset,layout.padding,layout.next)
    // console.log(S.name,S.internalName,[...S.parent.parent.members.keys()]);
    for(e of(S.parent.declaration.decorators||[]))
      if(e.decoratorKind===0&&e.name.expression.text==='layout')
        switch(e.name.property.text){
          case'pack':
            layout.align=1;
            break;
          case'union':
            layout.padding=Math.max(layout.offset|0,layout.padding|0);
            layout.offset=layout.ptr=0;
            // layout.padding=layout.next=Math.max(layout.offset|0,layout.padding|0);
            // // layout.padding=Math.max(layout.padding|0,layout.next|0);
            // layout.offset=0;
            break;
          // return[o,o+=V]
        }
    for(e of(S.declaration.decorators||[]))
      if(e.decoratorKind===0&&e.name.expression.text==='layout')
        switch(e.name.property.text){
          case'embed':
            // console.error(S.instance.type.classReference);
            layout.size=layout.padding=S.instance.type.classReference.nextMemoryOffset;
            // console.error(e);
            break;
            // layout.size
          case'align':
            layout.align=e.args?.[0]?e.args[0].value.low:layout.size;
            break;
          case'padding':
            // console.log('pad',e.args?.[0])
            layout.padding=e.args?.[0]?e.args[0].value.low:layout.size;
            break;
          case'padAs':
            var a=e.args?.[0];
            if(a==null)
              throw new Error(`layout.padAs require 1 argument.`);
            var r=S.parent.parent.members.get(a.text||a.value||a);
            if(r==null)
              throw new Error(`type ${a.text||a.value||a} not found.`);
            // layout.padding=r;
            var os=r.instances.get('')?.nextMemoryOffset??-1;
            if(os<0){
              throw new Error(`can't get offset of ${r.name}(${r.internalName}).`);
            };
            layout.padding=os;
            // console.log(...e.args);
            break;
          case'padTo':
            var a=e.args?.[0];
            if(a==null){
              throw new Error(`layout.padAs require 1 argument.`);
            }else{
              layout.padding=a
            }
            break;
          case'offsetReset':
            layout.offset=layout.ptr=e.args?.[0]?e.args?.[0].value.low:0;
            break;
          case'offset':
            layout.offset=e.args?.[0]?e.args?.[0].value.low:layout.ptr;
            break;
        }
    layout.offset=align(layout.offset,layout.align)
    if(layout.autoNext)
      layout.next=align(layout.ptr,layout.align)+layout.padding;
    console.error(S.internalName,layout.offset,layout.padding,layout.next)
    return[layout.offset,layout.next]
  }}`)
}
module.exports=import('./lib/asc.mjs')
