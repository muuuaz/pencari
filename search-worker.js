const DB_NAME='cxc_smartqa_db';
let db=null, activeRequest=0;
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('id-ID').replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
function scoreQuestion(question, query){
  const a=norm(question), b=norm(query);
  if(!a||!b)return 0;
  if(a===b)return 1;
  const ac=a.replace(/\s/g,''),bc=b.replace(/\s/g,'');
  if(ac.includes(bc))return Math.min(.99,.91+.08*(bc.length/ac.length));
  const qt=[...new Set(b.split(' ').filter(Boolean))], at=new Set(a.split(' ').filter(Boolean));
  let hit=0;for(const t of qt)if(at.has(t))hit++;
  const coverage=hit/(qt.length||1),dice=(2*hit)/(qt.length+at.size||1);
  const phrase=qt.length>1&&a.includes(b)?1:0;
  return Math.min(.89,coverage*.68+dice*.22+phrase*.09);
}
self.onmessage=async e=>{
  const m=e.data;if(m.type!=='search')return;
  activeRequest=m.requestId;const reqId=activeRequest, query=m.query, key=norm(query);
  if(!key){postMessage({type:'results',requestId:reqId,query,items:[]});return}
  try{
    if(!db)db=await openDB();
    if(reqId!==activeRequest)return;
    const store=db.transaction('records','readonly').objectStore('records');
    const top=[];
    const add=(r,score)=>{if(score<.16)return;top.push({r,score});top.sort((x,y)=>y.score-x.score);if(top.length>8)top.length=8};
    // IndexedDB exact-match index first.
    const ix=store.index('questionNorm'), exact=ix.openCursor(IDBKeyRange.only(key));
    await new Promise(resolve=>{
      exact.onsuccess=()=>{const c=exact.result;if(!c){resolve();return}if(reqId!==activeRequest){resolve();return}add(c.value,1);c.continue()};
      exact.onerror=resolve;
    });
    if(reqId!==activeRequest)return;
    // Prefix range lookup accelerates common beginning-of-question searches.
    if(top.length<8){
      const prefix=ix.openCursor(IDBKeyRange.bound(key,key+'\uffff'));
      await new Promise(resolve=>{
        prefix.onsuccess=()=>{const c=prefix.result;if(!c||reqId!==activeRequest){resolve();return}add(c.value,Math.max(.94,scoreQuestion(c.value.question,query)));c.continue()};
        prefix.onerror=resolve;
      });
    }
    if(reqId!==activeRequest)return;
    if(top.length<8){
      const req=store.openCursor();
      await new Promise(resolve=>{
        req.onsuccess=()=>{
          const c=req.result;
          if(!c||reqId!==activeRequest){resolve();return}
          const r=c.value, score=scoreQuestion(r.question,query);
          add(r,score);
          c.continue();
        };
        req.onerror=resolve;
      });
    }
    if(reqId===activeRequest)postMessage({type:'results',requestId:reqId,query,items:top});
  }catch(err){if(reqId===activeRequest)postMessage({type:'error',requestId:reqId,message:err.message||String(err)})}
};
