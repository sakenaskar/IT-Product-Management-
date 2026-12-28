import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {clinic} from './api.mjs';
const info=process.env.CLINIC_TEST_ACCESS?fs.readFileSync(process.env.CLINIC_TEST_ACCESS,'utf8'):'';
const [mgr,pat]=[...info.matchAll(/^Пароль: (.+)$/gm)].map(m=>m[1].trim());
const invite=info.match(/второго менеджера: (\S+)/)?.[1];
function context(){
 let state;
 const store={async read(){return structuredClone(state)},async write(data,v){if(v!==state?.version)return false;state={data,version:(v||0)+1};return true}};
 return async(action,values={},cookie='',expected=200)=>{
  const r=await clinic(new Request('https://clinic.example/api/clinic',{method:'POST',headers:{cookie,'Content-Type':'application/json'},body:JSON.stringify({action,...values})}),store);
  const body=await r.json();
  assert.equal(r.status,expected,action+' '+(body.error||r.status));return {...body,cookie:r.headers.get('set-cookie')?.split(';')[0]};
 }
}
let day=new Date(Date.now()+86400000*3);if(!day.getUTCDay())day.setUTCDate(day.getUTCDate()+1);
const person={name:'Алина',phone:'+77000000001',consent:true,user:'alice',password:crypto.randomUUID()};
const booking={name:person.name,phone:person.phone,consent:true,doctor:'d1',service:'consult',date:day.toISOString().slice(0,10),time:'12:00',requestId:crypto.randomUUID()};
test('New accounts, session revocation, role isolation and contact privacy',async()=>{
 const api=context();
 await api('register',{...person,role:'manager',invite:'incorrect'},'',403);
 const a=await api('register',person);assert.equal(a.profile.role,'patient');assert.ok(a.cookie);
 await api('dashboard',{},a.cookie,401);
 await api('register',person,'',409);
 const {booking:b}=await api('create',booking,a.cookie);
 assert.equal((await api('create',booking,a.cookie)).booking.id,b.id);
 const x=await api('register',{...person,user:'other'});
 assert.equal((await api('mine',{},x.cookie)).bookings.length,0);
 assert.equal((await api('mine',{},a.cookie)).bookings.length,1);
 assert.equal((await api('track',{id:b.id})).booking.phone,undefined);
 assert.equal((await api('schedule')).bookings[0].id,undefined);
 await api('logout',{},a.cookie);await api('mine',{},a.cookie,401);
 const session=await api('login',person);
 assert.equal((await api('mine',{},session.cookie)).bookings.length,1)
});
test('Both seeded logins, invitation can be redeemed exactly once',{skip:!info},async()=>{
 const api=context();
 assert.equal((await api('login',{user:'manager',password:mgr})).profile.role,'manager');
 assert.equal((await api('login',{user:'patient',password:pat})).profile.role,'patient');
 const m=await api('register',{...person,role:'manager',invite});await api('dashboard',{},m.cookie);
 await api('register',{...person,user:'again',role:'manager',invite},'',403);
 await api('login',{user:'manager',password:crypto.randomUUID()},'',401)
});
test('Parallel confirmations, stale revision, new time, cancellation and reply',{skip:!info},async()=>{
 const api=context();
 const {cookie:staff}=await api('login',{user:'manager',password:mgr});
 const {cookie:patient}=await api('login',{user:'patient',password:pat});
 const {booking:a}=await api('create',booking,patient);
 const {booking:b}=await api('create',{...booking,phone:'+77000000002',requestId:crypto.randomUUID()});
 const decide=id=>api('decision',{id,status:'Confirmed',revision:1},staff);
 await Promise.all([decide(a.id),api('decision',{id:b.id,status:'Confirmed',revision:1},staff,409)]);
 const all=(await api('dashboard',{},staff)).bookings;
 assert.equal(all.filter(b=>b.status==='Confirmed').length,1);assert.equal(all.find(x=>x.id===b.id).status,'Conflict');
 await api('decision',{id:a.id,status:'Cancelled',revision:1},staff,409);
 await api('move',{id:a.id,date:a.date,time:'14:00',revision:2},staff);
 await api('patient',{id:a.id,revision:3,status:'Confirmed'},patient);
 assert.equal((await api('mine',{},patient)).bookings[0].time,'14:00');
 await api('patient',{id:a.id,revision:4,status:'Cancelled'},patient);
 assert.equal((await api('track',{id:a.id})).booking.status,'Cancelled');
 const q=await api('ask',{text:'Где находится вход?'},patient);
 await api('reply',{id:q.id,answer:'Со двора.'},staff);
 assert.equal((await api('answers',{ids:[q.id]},patient)).questions[0].answer,'Со двора.');
});
