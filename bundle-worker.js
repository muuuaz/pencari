self.onmessage=async e=>{
  if(e.data?.type!=='load')return;
  try{
    const response=await fetch('./database/cxc-database.jsonl.gz');
    if(!response.ok)throw new Error('File database tidak ditemukan ('+response.status+').');
    if(!('DecompressionStream' in self))throw new Error('Browser belum mendukung pembacaan database terkompresi. Perbarui Chrome.');
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
    const reader=stream.getReader(), decoder=new TextDecoder('utf-8');
    let pending='',batch=[],done=0;
    const total=267758;
    const flush=()=>{if(batch.length){postMessage({type:'batch',items:batch,total});done+=batch.length;batch=[]}};
    while(true){
      const {value,done:finished}=await reader.read();
      if(finished)break;
      pending+=decoder.decode(value,{stream:true});
      let cut;
      while((cut=pending.indexOf('\n'))>=0){
        const line=pending.slice(0,cut);pending=pending.slice(cut+1);
        if(!line.trim())continue;
        const item=JSON.parse(line);
        batch.push({...item,bundled:true,extra:[item.question,item.answer],headers:['PERTANYAAN','JAWABAN']});
        if(batch.length>=500)flush();
      }
    }
    pending+=decoder.decode();
    if(pending.trim()){const item=JSON.parse(pending);batch.push({...item,bundled:true,extra:[item.question,item.answer],headers:['PERTANYAAN','JAWABAN']})}
    flush();postMessage({type:'complete',done,total});
  }catch(err){postMessage({type:'error',message:err.message||String(err)})}
};
