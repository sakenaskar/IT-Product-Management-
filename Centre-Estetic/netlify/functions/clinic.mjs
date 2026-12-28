import {clinic} from '../../server/api.mjs';
import {openStorage} from '../../server/storage.mjs';
export const config={path:'/api/clinic'};
export default async function handle(request,context){
  return clinic(request,openStorage(),context.ip,process.env.CLINIC_PASSWORD_HASH);
}
