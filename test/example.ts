import './def.ts';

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
