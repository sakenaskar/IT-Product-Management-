import {saveCopy} from '../../server/backup.mjs';
import {openStorage} from '../../server/storage.mjs';
// Каждый день в 20:00 UTC, это 01:00 по Алматы. Срабатывает только на опубликованной версии сайта.
export const config={schedule:'0 20 * * *'};
export default async function backup(){
  const store=openStorage(),current=await store.read();
  if(!current){console.log('Backup skipped: no data yet');return}
  const copy=await saveCopy(store.copies,current.data,'auto');
  console.log('Backup saved:',copy.key);
}
