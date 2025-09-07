
// interface TypedPropertyDescriptor<T> {
//   configurable?: boolean;
//   enumerable?: boolean;
//   writable?: boolean;
//   value?: T;
// // @ts-ignore
//   get?(): T;
// // @ts-ignore
//   set?(value: T): void;
// }

// type FieldDeclarationFactor=(
//   target: any,
//   propertyKey: string,
//   descriptor?: TypedPropertyDescriptor<any>
// ) => TypedPropertyDescriptor<any> | void;
type FieldDeclarationFactor=(_:FieldDeclarationArgs)=>FieldDeclarationResult
type FieldDeclarationResult=void&FieldDeclarationFactor
type FieldDeclarationArgs=void

type ConstructorDeclarationFactor=(_:ConstructorDeclarationArgs)=>ConstructorDeclarationResult &{():ConstructorDeclarationFactor}
type ConstructorDeclarationResult=void&ConstructorDeclarationFactor
type ConstructorDeclarationArgs=Constructor

// @ts-ignore
type Constructor =
  (new (...args: any[]) => unknown)
  | (abstract new (...args: any[]) => unknown);

// interface Layout{
//   offset:0
// }
declare namespace layout{
  /** 对于所有字段: offset=0 对于类: offset使用子字段中占用最大的元素 */
  export const union:ConstructorDeclarationFactor //(c:ConstructorDeclarationArgs):ConstructorDeclarationResult;
  /** 对于所有字段: align=1 */
  export const pack:ConstructorDeclarationFactor //(c:ConstructorDeclarationArgs):ConstructorDeclarationResult;
  /** 禁用运行时空值检查 */
  export const uncheck:FieldDeclarationFactor;
  /** 设置到下一个字段的填充量(默认为其字段大小) */
  export function padding(pad?:number):FieldDeclarationFactor;
  /** 设置此字段的对齐量，应该为2的整幂(默认为其字段大小) */
  export function align(align?:number):FieldDeclarationFactor;
  /** 设置此字段的对齐前偏移量 */
  export function offset(offset?:number):FieldDeclarationFactor;
  /** 重新设置此字段及后续字段的偏移量 */
  export function offsetReset(offset?:number):FieldDeclarationFactor;
  /** 设置后续字段的偏移量 */
  export function padTo(offset:number):FieldDeclarationFactor;
  /** 设置后续字段的偏移量为指定类的末尾的偏移量 */
  export function padAs(Class:string|Constructor):FieldDeclarationFactor;
  /** 修改字段填充量和访问方式，使其子字段指针指向类内部的内存，不存储指针而是直接存储指向的值
   * 例:
   * @embed fieldName!:FieldType
   * 相当于：
   * @padAs<FieldType>()
   *  get[fieldName]():FieldType{return changetype<FieldType>(changetype<usize>(this)+offsetof<this>(filedName))}
   *  set[fieldName](v:FieldType):void{memory.copy(this[fieldName],v,offsetof<FieldType>())}
   * */
  export const embed:FieldDeclarationFactor;
  // export function fieldExpr(code:string|((info:{fieldName:string,current:Layout,next:Layout,parent:Layout})=>Layout)):FieldDeclarationFactor;
  // export function classExpr(code:string|((info:{fieldName:string,current:Layout,next:Layout,parent:Layout})=>Layout)):(c:Constructor)=>void;
}
