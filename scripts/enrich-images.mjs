// Run locally: TMDB_TOKEN=... npm run images. The token stays in Node, never in Vite.
import fs from 'node:fs/promises';
import { parseRows } from '../src/data/parse-rows.js';

const token=process.env.TMDB_TOKEN, key=process.env.TMDB_API_KEY;
if(!token&&!key){console.error('Set TMDB_TOKEN (read access token) or TMDB_API_KEY (v3 key).');process.exit(1)}
const read = async path => parseRows(await fs.readFile(new URL(path, import.meta.url), 'utf8'));
const events = await read('../src/data/events/events.txt');
const chars = await read('../src/data/characters/characters.txt');
const outPath = new URL('../src/data/media/enriched.json', import.meta.url);
let out = { events: {}, characters: {} };
try { out = JSON.parse(await fs.readFile(outPath, 'utf8')); } catch {};
const cache=new Map();const img=(p,size)=>p?'https://image.tmdb.org/t/p/'+size+p:null;
async function api(path,params={}){const u=new URL('https://api.themoviedb.org/3/'+path);for(const[k,v]of Object.entries(params))u.searchParams.set(k,v);if(key)u.searchParams.set('api_key',key);for(let i=0;i<3;i++){const res=await fetch(u,{headers:token?{Authorization:'Bearer '+token}:{},signal:AbortSignal.timeout(25000)});if(res.status===429){await new Promise(r=>setTimeout(r,1500*(i+1)));continue}if(!res.ok)throw Error(`${res.status} ${path}`);return res.json()}throw Error('rate limited')}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
for(const e of events){const[id,,, , ,work,year,tmdb]=e;try{const [type,num]=tmdb.split(':');if(!cache.has(tmdb)){let item;try{item=await api(`${type}/${num}`,{append_to_response:'images,credits',include_image_language:'en,null'})}catch{const q=work.replace(/\s*[–-].*$/,'');const result=await api(`search/${type}`,{query:q});const found=result.results.find(x=>norm(x.title||x.name||'')===norm(q));if(!found)throw Error('No exact match');item=await api(`${type}/${found.id}`,{append_to_response:'images,credits',include_image_language:'en,null'})}cache.set(tmdb,item)}const m=cache.get(tmdb);out.events[id]={poster:img(m.poster_path,'w500'),images:[...new Set([img(m.backdrop_path,'w1280'),...(m.images?.backdrops||[]).slice(0,5).map(x=>img(x.file_path,'w1280'))].filter(Boolean))]};for(const cid of e[12].split(',')){const c=chars.find(x=>x[0]===cid);if(!c||c[3]==='—')continue;const names=c[3].replace(/\s*\(giọng\)/g,'').split(' / ').map(norm);const cast=m.credits?.cast?.filter(x=>names.includes(norm(x.name))&&x.profile_path)||[];if(cast.length){const old=out.characters[cid]?.actorImages||[];out.characters[cid]={actorImages:[...new Set([...old,...cast.map(x=>img(x.profile_path,'w342'))])].slice(0,4)}}}console.log('OK',id,m.title||m.name)}catch(err){console.warn('SKIP',id,err.message)}await fs.writeFile(outPath,JSON.stringify(out,null,2));}
console.log('Saved',Object.keys(out.events).length,'event image sets and',Object.keys(out.characters).length,'actor profiles. Actor portraits are labeled separately.');
