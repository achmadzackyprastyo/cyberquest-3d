import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
test('server Node menerima PORT, menayangkan game dan health check',async()=>{
 const socket=createServer();socket.listen(0,'127.0.0.1');await once(socket,'listening');const port=socket.address().port;await new Promise(r=>socket.close(r));
 const child=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
 try {
 await Promise.race([once(child.stdout,'data'),new Promise((_,reject)=>setTimeout(()=>reject(Error('server timeout')),4000).unref())]);
 const base='http://127.0.0.1:'+port;
 const health=await fetch(base+'/health');assert.equal(health.status,200);assert.deepEqual(await health.json(),{status:'ok'});
 const main=await fetch(base);assert.equal(main.status,200);assert.match(await main.text(),/CyberQuest/);
 for(const p of ['/app.js','/world.js','/content.js','/model.js','/style.css','/favicon.svg'])assert.equal((await fetch(base+p)).status,200,p);
 assert.equal((await fetch(base+'/no-file')).status,404);
 assert.equal((await fetch(base+'/health',{method:'POST'})).status,405);
 assert.equal((await fetch(base+'/%2e%2e%2fpackage.json')).status,403);
 }finally{child.kill();await once(child,'exit');}
});
