// Резервные копии расписания. Сеансы входа и счётчики попыток в копию не попадают.
const DAY=86400000,LISTS=['bookings','questions','faq','closed','accounts'];
export const KEEP={auto:14,manual:10,restore:5},KEEP_DAYS=30;
const KEY=/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)(\d{3})Z_(auto|manual|restore)_b(\d+)_q(\d+)$/;
export function describe(key){
 const m=KEY.exec(key);if(!m)return null;
 return {key,at:`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}.${m[7]}Z`,kind:m[8],bookings:+m[9],questions:+m[10]};
}
export const snapshot=db=>({format:1,usedInvite:!!db.usedInvite,...Object.fromEntries(LISTS.map(k=>[k,db[k]||[]]))});
export const readable=copy=>copy?.format===1&&LISTS.every(k=>Array.isArray(copy[k]));
export async function listCopies(copies){
 return (await copies.list()).map(describe).filter(Boolean).sort((a,b)=>b.key.localeCompare(a.key));
}
export async function saveCopy(copies,db,kind,now=Date.now()){
 const data=snapshot(db),key=new Date(now).toISOString().replace(/[-:.]/g,'')+`_${kind}_b${data.bookings.length}_q${data.questions.length}`;
 await copies.put(key,data);
 // Старые копии удаляются только после того, как новая записана.
 const seen={};
 for(const c of await listCopies(copies)){
  seen[c.kind]=(seen[c.kind]||0)+1;
  if(c.key!==key&&(seen[c.kind]>KEEP[c.kind]||Date.parse(c.at)<now-KEEP_DAYS*DAY))await copies.remove(c.key);
 }
 return describe(key);
}
// Возвращает заявки, вопросы, FAQ и закрытое время из копии. Аккаунты только добавляются: никто не теряет вход.
export function restoreInto(db,copy){
 for(const k of ['bookings','questions','faq','closed'])db[k]=structuredClone(copy[k]);
 const known=new Set(db.accounts.map(a=>a.user));
 db.accounts.push(...copy.accounts.filter(a=>!known.has(a.user)));
 db.usedInvite=!!(db.usedInvite||copy.usedInvite);
}
