const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const {cors}=await import('../lib/cors.mjs');
 for(const origin of ['https://localhost','https://mitdev-weld.vercel.app','https://evil.example']){
  const headers={};const res={setHeader:(k,v)=>headers[k]=v,status(n){this.code=n;return this},end(){}};
  const permitted=origin!=='https://evil.example';
  assert.equal(cors({method:'OPTIONS',headers:{origin,'access-control-request-method':'GET'}},res),true);
  assert.equal(res.code,permitted?204:403);
  assert.equal(headers['Access-Control-Allow-Origin'],permitted?origin:undefined);
  assert.equal(headers.Vary,'Origin');
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.indexOf('src="config.js"')<html.indexOf('src="app.js"'));
 assert.match(html,/Content-Security-Policy/);
 const pwa=fs.readFileSync('pwa.js','utf8');
 assert.match(pwa,/!window.KIRO_NATIVE&&'serviceWorker' in navigator/);
 console.log('Stage 3 native safety checks PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
