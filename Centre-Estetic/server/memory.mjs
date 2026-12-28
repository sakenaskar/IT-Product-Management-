// Хранилище в памяти для локального запуска. Повторяет правило Netlify Blobs: запись принимается, только если версия не изменилась.
export function memoryStore(){
 let data;const saved=new Map();
 return {
  async read(){return structuredClone(data)},
  async write(next,v){if(v!==data?.version)return false;data={version:(v||0)+1,data:structuredClone(next)};return true},
  copies:{
   async list(){return [...saved.keys()]},
   async get(key){return structuredClone(saved.get(key)??null)},
   async put(key,value){saved.set(key,structuredClone(value))},
   async remove(key){saved.delete(key)}
  }
 };
}
