import {createServer} from 'node:http';
import {readFile,mkdir,access} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url)));
const config=JSON.parse(await readFile(new URL('../project.json',import.meta.url),'utf8'));
const handler=config.api?(await import(new URL('../src/api.mjs',import.meta.url))).responder:null;
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  if(config.search&&url.pathname==='/api/pesquisa'){
   const q=url.searchParams.get('q')||'';await new Promise(r=>setTimeout(r,q.length===1?150:10));
   const nomes=['Ana','Anabela','André','Beatriz','Carlos','Rui'];res.setHeader('Content-Type','application/json');res.end(JSON.stringify(nomes.filter(n=>n.toLowerCase().includes(q.toLowerCase()))));return;
  }
  if(handler&&(url.pathname.startsWith('/produtos')||url.pathname.startsWith('/chamados'))){
   let body='';for await(const part of req){body+=part;if(body.length>65536){res.writeHead(413).end();return;}}
   const request=new Request('http://127.0.0.1'+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body})});
   const response=await handler(request);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));return;
  }
  const relative=url.pathname==='/'?'public/index.html':url.pathname.startsWith('/src/')?'.'+url.pathname:'public'+url.pathname;
  const target=path.resolve(root,relative);if(!target.startsWith(root+path.sep)||!mime[path.extname(target)]){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',mime[path.extname(target)]);res.end(await readFile(target));
 }catch{res.writeHead(500,{'Content-Type':'application/json'}).end(JSON.stringify({erro:'Erro interno.'}));}
});
const port=Number(process.env.PORT||4180);server.listen(port,'127.0.0.1',()=>console.log(`Projeto local: http://127.0.0.1:${server.address().port} · Ctrl+C para terminar.`));
