var _
,asp=require('../index.js')
// ,as=require('assemblyscript')
// ,ast=require('assemblyscript/dist/transform.js')
// ,asc=require('assemblyscript/asc')
,console=require('node:console')
,fs=require('node:fs')
// ,binaryen=require('binaryen')
,{resolve}=require('node:path')
,{readFile,writeFile}=require('node:fs/promises')

var root=__dirname
,dist=resolve(root,'../dist')
Promise.resolve(asp).then(
  asc=>asc.compileString({
    ['def.ts']:``,
    ['example.ts']:fs.readFileSync(resolve(root,'./example.ts'),'utf8')
  },{
    runtime:'stub',
    // transform:[resolve(root,'./asc.js')],
    outFile:resolve(dist,'./example.wasm'),
    textFile:resolve(dist,'./example.wat'),
  })
).then(
  e=>e.error?console.error(String(e.stderr)):Promise.all(Object.entries(e).map(e=>e[0].startsWith(dist)&&writeFile(e[0],e[1]))),
  console.error
)
