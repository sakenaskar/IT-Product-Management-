import {getStore} from '@netlify/blobs';
export function openStorage(){
  const storage=getStore({name:'clinic-v2',consistency:'strong'});
  const archive=getStore({name:'clinic-v2-backups',consistency:'strong'});
  return {
    async read(){
      const v=await storage.getWithMetadata('schedule',{type:'json'});
      return v ? {data:v.data,version:v.etag} : null;
    },
    async write(data,version){
      const result=await storage.setJSON('schedule',data,version?{onlyIfMatch:version}:{onlyIfNew:true});
      return result.modified;
    },
    copies:{
      async list(){return (await archive.list()).blobs.map(b=>b.key)},
      get:key=>archive.get(key,{type:'json'}),
      put:(key,data)=>archive.setJSON(key,data),
      remove:key=>archive.delete(key)
    }
  };
}
