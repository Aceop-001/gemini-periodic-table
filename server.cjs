const http=require('node:http'),fs=require('node:fs')
const tracks=new Set(['/assets/cupid.mp3','/assets/not-cute-anymore.mp3','/assets/safari.mp3','/assets/parano.mp3'])
http.createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const music=tracks.has(path)
  const file=__dirname+(music?path:'/index.html')
  res.writeHead(200,{
    'Content-Type':music?'audio/mpeg':'text/html; charset=utf-8',
    'Content-Length':fs.statSync(file).size,
    'Cache-Control':'no-store'
  })
  fs.createReadStream(file).pipe(res)
}).listen(4182,'127.0.0.1')
