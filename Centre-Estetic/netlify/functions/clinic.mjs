import {getStore} from '@netlify/blobs';
import {clinic} from '../../server/api.mjs';
export const config={path:'/api/clinic'};
export default async function handle(request,context){
  const storage=getStore({name:'clinic-v2',consistency:'strong'});
  return clinic(request,{
    async read(){
      const v=await storage.getWithMetadata('schedule',{type:'json'});
      return v ? {data:v.data,version:v.etag} : null;
    },
    async write(data,version){
      const result=await storage.setJSON('schedule',data,version?{onlyIfMatch:version}:{onlyIfNew:true});
      return result.modified;
    }
  },context.ip,process.env.CLINIC_PASSWORD_HASH);
}
