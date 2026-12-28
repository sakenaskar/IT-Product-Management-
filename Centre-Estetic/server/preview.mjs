import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {clinic} from './api.mjs';
let data;
const store={async read(){return structuredClone(data)},async write(next,v){if(v!==data?.version)return false;data={version:(v||0)+1,data:next};return true}};
createServer(async(req,res)=>{
 const url=new URL(req.url,'http://'+req.headers.host);
 if(url.pathname==='/api/clinic'){
  const bits=[];for await(const bit of req)bits.push(bit);
  const q=new Request(url,{method:req.method,headers:req.headers,body:req.method==='POST'?Buffer.concat(bits):undefined});
  const r=await clinic(q,store);res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(await r.text());
 }
 const file=url.pathname==='/'?'/index.html':url.pathname;
 if(!/^\/(assets\/)?[a-zA-Z0-9_-]+\.(html|css|js|webp|png|svg)$/.test(file)){res.writeHead(404);return res.end()}
 try{const b=readFileSync('public'+file);res.setHeader('content-type',({html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',svg:'image/svg+xml'})[file.split('.').at(-1)]);res.end(b)}catch{res.writeHead(404);res.end()}
}).listen(Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:process.env.PORT||4173),'127.0.0.1')
