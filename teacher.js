/* AI Teacher, Phase 01: local search only. No language model is connected. */
const EXTRA={'গুণ':{ex:'৩টি ঝুড়িতে ৪টি করে আম থাকলে মোট আম ৪ × ৩ = ১২টি।',en:'Multiplication is repeated addition: 4 × 3 = 4 + 4 + 4 = 12.',keys:'multiplication multiply'},
'ভগ্নাংশ':{ex:'একটি রুটি সমান ৪ ভাগ করে ৩ ভাগ নিলে তা ৩/৪।',en:'A fraction shows equal parts of a whole. In 3/4, 3 is the numerator and 4 is the denominator.',keys:'fraction numerator denominator'},
'সালোকসংশ্লেষণ':{ex:'অনেক দিন অন্ধকারে রাখা গাছের পাতা ফ্যাকাশে হয়ে যায়, কারণ আলো ছাড়া সে খাদ্য তৈরি করতে পারে না।',en:'Photosynthesis is how green plants make food using light, water and carbon dioxide, releasing oxygen.',keys:'photosynthesis chlorophyll'},
'গতি':{ex:'স্থির অবস্থা থেকে ২ m/s² ত্বরণে চললে ৫ সেকেন্ডে বেগ হয় ১০ m/s।',en:'Motion is a change of position over time. Velocity has direction; acceleration is the rate of change of velocity.',keys:'motion velocity acceleration speed'}};
const NONE='দুঃখিত, এই প্রশ্নের উত্তর আমার সংরক্ষিত কনটেন্টে নেই।';
const chapterNames=p=>[...new Set([...DB.chapters.filter(c=>c.classes.includes(p.cls)&&DB.subjects.find(s=>s.id===c.subjectId)?.name===p.sub).map(c=>c.title),...chaps(p).map(c=>c.title)])];
const found=p=>chaps(p).filter(c=>p.ch===ALL||c.title===p.ch);
const lessonsOf=p=>packs().filter(k=>subOf(k)===p.sub&&p.cls===6).flatMap(k=>k.chapters.filter(c=>p.ch===ALL||chTitle(k,c)===p.ch).flatMap(c=>(c.lessons||[]).map(l=>({ch:chTitle(k,c),...l}))));
const tag=c=>c.pk?'আমদানি করা কনটেন্ট':'নমুনা কনটেন্ট, পাঠ্যবইয়ের নয়';
const STOP=new Set('কী কি কাকে বলে কেন কীভাবে কিভাবে এই একটি বিষয় বিষয়টি আমাকে বুঝিয়ে দাও বলো what is are the a an of how why explain me please does do'.split(' '));
const words=t=>t.toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}\p{N}]+/u).filter(w=>w.length>1&&!STOP.has(w));
const stem=w=>w.length>4?w.slice(0,-2):w;
function knowledge(p){return [
 ...found(p).flatMap(c=>{const x=c.pk?{}:EXTRA[c.title]||{};return[
  {title:c.title+' '+(x.keys||''),body:[c.intro,c.note,x.ex].filter(Boolean).join('\n'),en:x.en,src:tag(c)},
  ...c.qs.map(([,,q,o,a,e])=>({title:q,body:(o?o[a]:a)+'\n'+e,src:tag(c)}))].filter(k=>k.body)}),
 ...lessonsOf(p).map(l=>({title:l.ch+' '+l.title,body:[l.simple,l.detail,l.examples].filter(Boolean).join('\n'),src:'আমদানি করা পাঠ'}))].filter(k=>k.body)}
/* Retrieval: at least half of the meaningful words must match. */
function search(query,p){const w=words(query).map(stem);if(!w.length)return null;
 let best=null,top=0;for(const k of knowledge(p)){const head=k.title.toLowerCase().normalize('NFC'),all=head+' '+k.body.toLowerCase().normalize('NFC');
  const hit=w.filter(x=>all.includes(x)).length,score=hit+w.filter(x=>head.includes(x)).length;if(hit/w.length>=.5&&score>top){top=score;best=k}}
 return best}
const ACTIONS={explain:'এই বিষয়টি বুঝিয়ে দাও।',example:'উদাহরণসহ শেখাও।',facts:'গুরুত্বপূর্ণ তথ্য দাও।',mcq:'আমাকে MCQ পরীক্ষা নাও।',wrong:'আমার ভুল উত্তর বুঝিয়ে দাও।',note:'সংক্ষিপ্ত নোট তৈরি করো।'};
/* Answer provider: replace this one function when an open-source model is added. */
function answer({text,action,p,msgs}){
 if(action==='wrong'){const m=[...msgs].reverse().find(x=>x.mcq&&x.picked!==undefined&&x.picked!==x.mcq.a);const q=m?m.mcq:pool(p).find(x=>x.o&&store.get('wrong',[]).includes(x.id));
  return{text:q?`প্রশ্ন: ${q.q}\nসঠিক উত্তর: ${q.o[q.a]}\nকারণ: ${q.e}`:'এই বাছাইয়ে কোনো ভুল উত্তর পাওয়া যায়নি। আগে একটি MCQ দাও।'}}
 if(!action){const k=search(text,p),eng=!/[\u0980-\u09FF]/.test(text);
  return{text:k?`${eng&&k.en?k.en:k.body}${eng&&!k.en?'\n(English answer is not available; showing Bengali.)':''}\n\n📌 ${k.src}`:eng?"Sorry, I don't have an answer for this in my saved content.":NONE+' শ্রেণি, বিষয় বা অধ্যায় বদলে দেখতে পারো।'}}
 if(p.ch===ALL)return{text:'আগে উপরে থেকে একটি অধ্যায় বেছে নাও।'};
 if(action==='mcq'){const l=pool(p).filter(q=>q.type==='m');if(!l.length)return{text:'এই অধ্যায়ের MCQ এখনো যুক্ত হয়নি।'};const q=l[msgs.filter(x=>x.mcq?.ch===p.ch).length%l.length];return{mcq:{q:q.q,o:q.o,a:q.a,e:q.e,ch:p.ch}}}
 const c=found(p)[0],x=c&&!c.pk?EXTRA[c.title]||{}:{},ls=lessonsOf(p),join=k=>ls.map(l=>l[k]).filter(Boolean).join('\n');
 const body={explain:[join('simple')||join('detail'),c?.intro,c?.note&&'মনে রাখো: '+c.note],example:[join('examples'),x.ex,c?.note],facts:[join('facts'),c?.topics?.length&&'মূল বিষয়: '+c.topics.join(', '),c?.note],note:[join('summary'),c?.intro&&'• '+c.intro,c?.obj&&'• লক্ষ্য: '+c.obj,c?.note&&'• '+c.note]}[action].filter(Boolean).join('\n');
 return{text:body?`${p.ch} (শ্রেণি ${bn(p.cls)})\n\n${body}\n\n📌 ${c?tag(c):'আমদানি করা পাঠ'}\nনিজের ভাষায় একবার বলে দেখো, তাহলে বুঝতে পারবে।`:NONE}}

function AITeacher(){
 const [p,setP]=usePick(),[msgs,setMsgs]=useStored('teacherChat',[]),[q,setQ]=useState(''),end=useRef();
 useEffect(()=>{if(msgs.length)end.current.scrollIntoView({block:'nearest'})},[msgs.length]);
 const send=(text,action)=>{text=text.trim();if(!text)return alertBar('আগে প্রশ্ন লেখো');setMsgs([...msgs,{me:1,text},answer({text,action,p,msgs})].slice(-40));setQ('')};
 const pickOpt=(i,k)=>setMsgs(msgs.map((m,j)=>j===i?{...m,picked:k}:m));
 const names=chapterNames(p);
 return html`<div><div class="msg">আসসালামু আলাইকুম ও শুভেচ্ছা! আমি তোমার শিক্ষক সহায়ক। শ্রেণি, বিষয় ও অধ্যায় বেছে প্রশ্ন করো।</div><p><span class="demo">জেনারেটিভ AI নয়: সংরক্ষিত কনটেন্ট থেকে খুঁজে উত্তর দেয়</span></p>
 <div class="form"><div class="two"><${Select} label="শ্রেণি" value=${p.cls} set=${v=>setP({cls:+v,sub:subs(+v).includes(p.sub)?p.sub:'গণিত',ch:ALL})} opts=${CLASSES}/><${Select} label="বিষয়" value=${p.sub} set=${v=>setP({...p,sub:v,ch:ALL})} opts=${subs(p.cls)}/></div><${Select} label="অধ্যায়" value=${p.ch} set=${v=>setP({...p,ch:v})} opts=${[ALL,...names]}/></div>
 ${!knowledge(p).length&&html`<p class="err">এই বাছাইয়ের কনটেন্ট এখনো যুক্ত হয়নি।</p>`}
 <div aria-live="polite">${msgs.map((m,i)=>m.mcq?html`<div key=${i} class="card pop"><b>${m.mcq.q}</b>${m.mcq.o.map((o,k)=>html`<button key=${k} class=${'opt '+(m.picked===undefined?'':k===m.mcq.a?'good':k===m.picked?'bad':'')} disabled=${m.picked!==undefined} onClick=${()=>pickOpt(i,k)}>${o}</button>`)}${m.picked!==undefined&&html`<p>${m.picked===m.mcq.a?'সঠিক! ':'ঠিক হয়নি। '}${m.mcq.e}</p>`}</div>`:html`<div key=${i} class=${'msg '+(m.me?'me':'')}>${m.text}</div>`)}</div>
 <div class="row pop" style=${{flexWrap:'wrap'}}>${Object.entries(ACTIONS).map(([a,t])=>html`<button key=${a} class="chip" onClick=${()=>send(t,a)}>${t}</button>`)}</div>
 <div ref=${end} class="row pop"><input aria-label="প্রশ্ন" placeholder="প্রশ্ন লেখো (বাংলা বা English)" value=${q} onInput=${e=>setQ(e.target.value)} onKeyDown=${e=>e.key==='Enter'&&send(q)}/><button class="btn" onClick=${()=>send(q)}>পাঠাও</button></div>
 <button class="chip pop" disabled=${!msgs.length} onClick=${()=>{setMsgs([]);alertBar('কথোপকথন মুছে ফেলা হয়েছে')}}>কথোপকথন মুছুন</button></div>`}

STUDENT.unshift(T('aiteacher','👩‍🏫','#6ee7b7','AI শিক্ষক','প্রশ্ন করো, ধাপে ধাপে শেখো'));
MODULES.aiteacher=AITeacher;
start();
