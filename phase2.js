/* Phase 02: student system. Sample data only, not NCTB or board content. */
const store={get(k,d){try{return JSON.parse(localStorage.getItem('eb:'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('eb:'+k,JSON.stringify(v));return true}catch(e){return false}}}; // swap for Supabase later
const useStored=(k,d)=>{const [v,s]=useState(()=>store.get(k,d));return[v,n=>{s(n);const ok=store.set(k,n);if(!ok)alertBar('সংরক্ষণ করা যায়নি');return ok}]};
const alertBar=m=>{const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2500)};
const ALL='সব', TYPES={m:'MCQ',s:'সংক্ষিপ্ত',c:'সৃজনশীল',t:'সত্য/মিথ্যা',f:'শূন্যস্থান'}, DIFF=['সহজ','মাঝারি','কঠিন'];

/* Editable curriculum: question = [type, difficulty, text, options, answer, explanation] */
const M=(d,q,o,a,e)=>['m',d,q,o,a,e];
const CH=[
{id:'3m',cls:3,sub:'গণিত',title:'গুণ',intro:'গুণ হলো একই সংখ্যার বারবার যোগ।',obj:'গুণকে যোগ দিয়ে বোঝা',topics:['নামতা','গুণফল'],note:'৪ × ৩ = ৪ + ৪ + ৪ = ১২',qs:[
M(1,'৪ × ৩ = ?',['৭','১২','১৪','৯'],1,'৪ তিনবার যোগ করলে ১২।'),M(1,'৫ × ৬ = ?',['৩০','১১','২৫','৩৬'],0,'৫ ছয়বার যোগ করলে ৩০।'),
['t',1,'কোনো সংখ্যাকে ০ দিয়ে গুণ করলে ০ হয়।',['সত্য','মিথ্যা'],0,'শূন্যবার নিলে কিছুই থাকে না।'],['f',1,'৭ × ২ = ____',null,'১৪','৭ + ৭ = ১৪']]},
{id:'6m',cls:6,sub:'গণিত',title:'ভগ্নাংশ',intro:'ভগ্নাংশ পূর্ণ বস্তুর সমান অংশ বোঝায়।',obj:'লব ও হর চেনা এবং যোগ করা',topics:['লব ও হর','সমতুল ভগ্নাংশ'],note:'যোগের আগে হর সমান করতে হয়।',qs:[
M(1,'১/২ এর সমতুল কোনটি?',['২/৪','২/৩','১/৪','৩/৪'],0,'লব ও হরকে ২ দিয়ে গুণ।'),M(2,'১/২ + ১/৪ = ?',['২/৬','১/৬','৩/৪','১/৮'],2,'২/৪ + ১/৪ = ৩/৪'),M(2,'২/৩ × ৩/৪ = ?',['৫/৭','১/২','৮/৯','১/৩'],1,'৬/১২ = ১/২'),M(3,'৩/৪ ÷ ৩/৮ = ?',['৯/৩২','২','১/২','৩'],1,'৩/৪ × ৮/৩ = ২'),
['f',1,'৩/৫ ভগ্নাংশের হর ____',null,'৫','নিচের সংখ্যাটি হর।'],['s',2,'প্রকৃত ভগ্নাংশ কী?',null,'যে ভগ্নাংশের লব হরের চেয়ে ছোট।','যেমন ২/৫।']]},
{id:'6s',cls:6,sub:'বিজ্ঞান',title:'সালোকসংশ্লেষণ',intro:'উদ্ভিদ আলোর সাহায্যে খাদ্য তৈরি করে।',obj:'উপাদান ও উৎপাদ বলতে পারা',topics:['ক্লোরোফিল','কার্বন ডাই-অক্সাইড','অক্সিজেন'],note:'CO₂ + পানি + আলো → গ্লুকোজ + অক্সিজেন',qs:[
M(1,'সালোকসংশ্লেষণে কোন গ্যাস নির্গত হয়?',['নাইট্রোজেন','অক্সিজেন','হাইড্রোজেন','কার্বন ডাই-অক্সাইড'],1,'পানি ভেঙে অক্সিজেন বের হয়।'),M(1,'পাতার সবুজ রঞ্জক কোনটি?',['হিমোগ্লোবিন','মেলানিন','ক্লোরোফিল','ক্যারোটিন'],2,'ক্লোরোফিল আলো শোষণ করে।'),M(2,'প্রধানত কোথায় ঘটে?',['পাতায়','মূলে','ফুলে','বীজে'],0,'পাতায় ক্লোরোফিল বেশি।'),
['t',1,'সালোকসংশ্লেষণের জন্য আলো লাগে।',['সত্য','মিথ্যা'],0,'আলো শক্তি জোগায়।'],['s',2,'উদ্ভিদ কোথা থেকে পানি নেয়?',null,'মূল দিয়ে মাটি থেকে।','কাণ্ড দিয়ে পাতায় পৌঁছায়।'],['c',3,'রিমা একটি টবের গাছ কয়েক দিন অন্ধকারে রাখল।\nক) ক্লোরোফিল কী?\nখ) আলো কেন দরকার?\nগ) গাছটির কী হবে?\nঘ) যুক্তি দাও।',null,'ক) সবুজ রঞ্জক খ) শক্তির উৎস গ) পাতা ফ্যাকাশে হবে ঘ) আলো ছাড়া খাদ্য তৈরি বন্ধ হয়।','নমুনা উত্তর।']]},
{id:'9p',cls:9,sub:'পদার্থবিজ্ঞান',title:'গতি',intro:'সময়ের সাথে অবস্থানের পরিবর্তনই গতি।',obj:'দ্রুতি, বেগ ও ত্বরণ আলাদা করা',topics:['সরণ','বেগ','ত্বরণ'],note:'v = u + at',qs:[
M(1,'ত্বরণের SI একক কোনটি?',['m/s','m/s²','m','N'],1,'বেগ পরিবর্তনের হার।'),M(2,'u=0, a=2 m/s², t=5 s হলে v = ?',['7 m/s','2.5 m/s','10 m/s','25 m/s'],2,'v = 0 + 2×5'),M(1,'সরণ কী ধরনের রাশি?',['স্কেলার','ভেক্টর','এককহীন','ধ্রুবক'],1,'মান ও দিক আছে।'),
['s',2,'দ্রুতি ও বেগের পার্থক্য কী?',null,'বেগের দিক আছে, দ্রুতির নেই।','বেগ ভেক্টর রাশি।']]}];

let subs=c=>c>8?['বাংলা','English','গণিত','পদার্থবিজ্ঞান','রসায়ন','জীববিজ্ঞান','তথ্য ও যোগাযোগ প্রযুক্তি']:subjects(c);
const SIC={'বাংলা':'📕','English':'🔤','গণিত':'🔢','বিজ্ঞান':'🔬','বাংলাদেশ ও বিশ্বপরিচয়':'🌏','পদার্থবিজ্ঞান':'🧲','রসায়ন':'⚗️','জীববিজ্ঞান':'🌱','তথ্য ও যোগাযোগ প্রযুক্তি':'💻'};
const chaps=p=>CH.filter(c=>c.cls===p.cls&&c.sub===p.sub);
const pool=p=>chaps(p).filter(c=>p.ch===ALL||c.title===p.ch).flatMap(c=>c.qs.map(([type,d,q,o,a,e],i)=>({id:c.id+i,type,d,q,o,a,e,ch:c.title,sub:c.sub})));
const usePick=()=>useStored('pick',{cls:6,sub:'গণিত',ch:ALL});
const Pick=({p,set})=>html`<div class="form"><div class="two"><${Select} label="শ্রেণি" value=${p.cls} set=${v=>set({cls:+v,sub:subs(+v).includes(p.sub)?p.sub:'গণিত',ch:ALL})} opts=${CLASSES}/><${Select} label="বিষয়" value=${p.sub} set=${v=>set({...p,sub:v,ch:ALL})} opts=${subs(p.cls)}/></div><${Select} label="অধ্যায়" value=${p.ch} set=${v=>set({...p,ch:v})} opts=${[ALL,...chaps(p).map(c=>c.title)]}/></div>`;
const Sample=()=>html`<p><span class="demo">নমুনা কনটেন্ট, NCTB বা বোর্ডের নয়</span></p>`;
const Empty=({t})=>html`<div class="empty pop">${t}</div>`;
const Chips=({items,v,set})=>html`<div class="row pop" style=${{flexWrap:'wrap'}}>${items.map(([k,l])=>html`<button key=${k} class=${'chip '+(v===k?'on':'')} onClick=${()=>set(k)}>${l}</button>`)}</div>`;
const ans=q=>q.o?q.o[q.a]:q.a;

function Classes(){
 const [p,set]=usePick(),[view,setView]=useState('subs'),[find,setFind]=useState(''),[only,setOnly]=useState(0),[ch,setCh]=useState(null);
 const back=v=>html`<button class="chip pop" onClick=${()=>setView(v)}>আগের ধাপ</button>`;
 if(view==='practice'||view==='exam')return html`<div>${back('detail')}${view==='exam'?html`<${Exam}/>`:html`<${Practice}/>`}</div>`;
 if(view==='detail')return html`<div>${back('chapters')}<div class="card pop"><h2>${ch.title}</h2><p>${ch.intro}</p><b>শিখনফল</b><p>${ch.obj}</p><b>গুরুত্বপূর্ণ বিষয়</b><p>${ch.topics.join(', ')}</p><b>নোট</b><p>${ch.note}</p></div><div class="row pop"><button class="btn" onClick=${()=>{set({...p,ch:ch.title});setView('practice')}}>অনুশীলন</button><button class="btn" onClick=${()=>{set({...p,ch:ch.title});setView('exam')}}>MCQ পরীক্ষা</button></div></div>`;
 if(view==='chapters'){const list=chaps(p).filter(c=>(c.title+c.topics).includes(find.trim())&&(!only||c.qs.some(q=>q[0]==='m')));
  return html`<div>${back('subs')}<h2>${p.sub}</h2><${Sample}/><input class="search" placeholder="অধ্যায় খুঁজুন" value=${find} onInput=${e=>setFind(e.target.value)}/><${Chips} items=${[[0,'সব অধ্যায়'],[1,'MCQ আছে']]} v=${only} set=${setOnly}/>${list.length?list.map(c=>html`<button key=${c.id} class="card pop row" style=${{width:'100%'}} onClick=${()=>{setCh(c);setView('detail')}}><b class="grow">${c.title}</b><small>${bn(c.qs.length)}টি প্রশ্ন</small></button>`):html`<${Empty} t="কোনো অধ্যায় পাওয়া যায়নি।"/>`}</div>`}
 return html`<div><${Chips} items=${CLASSES.map(c=>[c,'শ্রেণি '+bn(c)])} v=${p.cls} set=${c=>set({cls:c,sub:'গণিত',ch:ALL})}/><div class="grid">${subs(p.cls).map(s=>{const l=chaps({...p,sub:s}),mcq=l.some(c=>c.qs.some(q=>q[0]==='m'));return html`<button key=${s} class="card" onClick=${()=>{set({...p,sub:s,ch:ALL});setFind('');setView('chapters')}}><${Icon} t=${{icon:SIC[s],c:'#6ee7b7'}}/><strong>${s}</strong><small>${bn(l.length)}টি অধ্যায়</small><small>${l.length?'নোট ও প্রশ্ন আছে':'উপকরণ যোগ হয়নি'}</small><small>${mcq?'কুইজ আছে':'কুইজ নেই'}</small></button>`})}</div></div>`}

function Bank(){
 const [p,set]=usePick(),[t,setT]=useState(ALL),[d,setD]=useState(ALL);
 const list=pool(p).filter(q=>(t===ALL||q.type===t)&&(d===ALL||DIFF[q.d-1]===d));
 return html`<div><${Sample}/><${Pick} p=${p} set=${set}/><${Chips} items=${[[ALL,ALL],...Object.entries(TYPES)]} v=${t} set=${setT}/><${Chips} items=${[ALL,...DIFF].map(x=>[x,x])} v=${d} set=${setD}/>${list.length?list.map(q=>html`<div key=${q.id} class="card pop pre"><small>${TYPES[q.type]}, ${DIFF[q.d-1]}</small><b>${q.q}</b>${q.type==='m'&&html`<p>${q.o.join(' | ')}</p>`}<details><summary>উত্তর দেখুন</summary><p>${ans(q)}</p><small>${q.e}</small></details></div>`):html`<${Empty} t="এই ফিল্টারে প্রশ্ন নেই। শ্রেণি ৬-এর গণিত বেছে দেখুন।"/>`}</div>`}

function Exam(){
 const [p,set]=usePick(),[n,setN]=useState(5),[d,setD]=useState(ALL),[x,setX]=useState(null),[now,setNow]=useState(Date.now()),[hist,setHist]=useStored('history',[]);
 const av=pool(p).filter(q=>q.type==='m'&&(d===ALL||DIFF[q.d-1]===d));
 const submit=()=>{const items=x.qs.map(q=>[q.ch,x.a[q.id]===q.a?1:0,x.a[q.id]!==undefined?1:0]),right=items.filter(i=>i[1]).length;
  setHist([{at:Date.now(),sub:x.qs[0].sub,cls:p.cls,total:items.length,right,items},...store.get('history',[])]);setX({...x,done:true,ask:false});window.scrollTo(0,0)};
 useEffect(()=>{if(!x||x.done)return;const i=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(i)},[!!x&&!x.done]);
 useEffect(()=>{if(x&&!x.done&&now>=x.end)submit()},[now]);
 if(!x)return html`<div><${Sample}/><${Pick} p=${p} set=${set}/><div class="two"><${Select} label="প্রশ্ন সংখ্যা" value=${n} set=${v=>setN(+v)} opts=${[3,5,10]}/><${Select} label="কঠিনতা" value=${d} set=${setD} opts=${[ALL,...DIFF]}/></div><p class="mu pop">পাওয়া যাবে ${bn(Math.min(n,av.length))}টি প্রশ্ন, প্রতিটির জন্য ১ মিনিট।</p><button class="btn pop" disabled=${!av.length} onClick=${()=>{const qs=[...av].sort(()=>Math.random()-.5).slice(0,n);setNow(Date.now());setX({qs,a:{},i:0,end:Date.now()+qs.length*60000})}}>পরীক্ষা শুরু করুন</button>${!av.length&&html`<${Empty} t="এই বাছাইয়ে MCQ নেই।"/>`}</div>`;
 const total=x.qs.length,answered=Object.keys(x.a).length;
 if(x.done){const right=x.qs.filter(q=>x.a[q.id]===q.a).length,pc=Math.round(right*100/total);
  return html`<div><div class="card pop"><h2>${pc>=80?'চমৎকার':pc>=33?'উত্তীর্ণ':'আরও অনুশীলন দরকার'}</h2><p>মোট ${bn(total)}, সঠিক ${bn(right)}, ভুল ${bn(answered-right)}, উত্তর দাওনি ${bn(total-answered)}</p><p>প্রাপ্ত নম্বর ${bn(right)}/${bn(total)} (${bn(pc)}%)</p></div>${x.qs.map(q=>html`<div key=${q.id} class="card pop"><b>${q.q}</b><p>তোমার উত্তর: ${q.o[x.a[q.id]]??'দাওনি'} ${x.a[q.id]===q.a?'✅':'❌'}</p><p>সঠিক: ${ans(q)}</p><small>${q.e}</small></div>`)}<button class="btn pop" onClick=${()=>setX(null)}>নতুন পরীক্ষা</button></div>`}
 const q=x.qs[x.i],left=Math.max(0,Math.ceil((x.end-now)/1000)),go=i=>setX({...x,i});
 return html`<div><h2 class="pop">সময় বাকি ${bn(Math.floor(left/60))}:${bn(String(left%60).padStart(2,'0'))}</h2><${Chips} items=${x.qs.map((s,i)=>[i,bn(i+1)+(x.a[s.id]!==undefined?' ✓':'')])} v=${x.i} set=${go}/><div class="card pop"><b>${q.q}</b>${q.o.map((o,i)=>html`<button key=${q.id+i} class=${'opt '+(x.a[q.id]===i?'on':'')} aria-pressed=${x.a[q.id]===i} onClick=${()=>setX({...x,a:{...x.a,[q.id]:i}})}>${o}</button>`)}</div><div class="row pop"><button class="chip" disabled=${!x.i} onClick=${()=>go(x.i-1)}>আগের</button><button class="chip" disabled=${x.i===total-1} onClick=${()=>go(x.i+1)}>পরের</button><span class="grow"></span><button class="btn" onClick=${()=>setX({...x,ask:true})}>জমা দিন</button></div>${x.ask&&html`<div class="err pop">${bn(total-answered)}টি প্রশ্ন বাকি। জমা দিলে উত্তর বদলানো যাবে না।<div class="row pop"><button class="btn" onClick=${submit}>নিশ্চিত করুন</button><button class="chip" onClick=${()=>setX({...x,ask:false})}>ফিরে যান</button></div></div>`}</div>`}

function Practice(){
 const [p,set]=usePick(),[i,setI]=useState(0),[sel,setSel]=useState(null),[wrong,setWrong]=useStored('wrong',[]);
 const list=pool(p).filter(q=>q.type==='m'||q.type==='t'),q=list[i%list.length];
 const jump=j=>{setI(j);setSel(null)};
 const similar=()=>{for(let k=1;k<list.length;k++){const j=(i+k)%list.length;if(list[j].ch===q.ch)return jump(j)}jump(i+1)};
 return html`<div><${Sample}/><${Pick} p=${p} set=${v=>{set(v);jump(0)}}/>${!q?html`<${Empty} t="অনুশীলনের প্রশ্ন নেই।"/>`:html`<div class="card"><b>${q.q}</b>${q.o.map((o,k)=>html`<button key=${q.id+k} class=${'opt '+(sel!==null&&k===q.a?'good':sel===k?'bad':'')} disabled=${sel!==null} onClick=${()=>{setSel(k);if(k!==q.a&&!wrong.includes(q.id))setWrong([...wrong,q.id])}}>${o}</button>`)}${sel!==null&&html`<div class="pop"><b>${sel===q.a?'সঠিক!':'ঠিক হয়নি। সঠিক: '+ans(q)}</b><p>${q.e}</p><div class="row pop" style=${{flexWrap:'wrap'}}><button class="chip" onClick=${()=>setSel(null)}>আবার চেষ্টা</button><button class="btn" onClick=${similar}>একই ধরনের প্রশ্ন</button></div></div>`}</div>`}<p class="mu pop">ভুল হওয়া প্রশ্ন: ${bn(wrong.length)}</p></div>`}

function MyNotes(){
 const [p,set]=usePick(),[notes,setNotes]=useStored('notes',[]),[f,setF]=useState({title:'',body:''}),[find,setFind]=useState(''),[del,setDel]=useState(null),[dl,setDl]=useState(null);
 useEffect(()=>{window.claude?.use?.('downloads').then(d=>setDl(()=>d))},[]);
 const save=()=>{if(!f.title.trim()||!f.body.trim())return alertBar('শিরোনাম ও নোট লিখুন');const note={...f,id:f.id||Date.now(),cls:p.cls,sub:p.sub,ch:p.ch};if(setNotes(f.id?notes.map(n=>n.id===f.id?note:n):[note,...notes])){setF({title:'',body:''});alertBar('সংরক্ষিত হয়েছে')}};
 const list=notes.filter(n=>[n.title,n.body,n.sub,n.ch].join(' ').includes(find.trim()));
 return html`<div><${Pick} p=${p} set=${set}/><div class="form"><input placeholder="শিরোনাম" value=${f.title} onInput=${e=>setF({...f,title:e.target.value})}/><textarea rows="5" placeholder="নোট লিখুন" value=${f.body} onInput=${e=>setF({...f,body:e.target.value})}></textarea><button class="btn" onClick=${save}>${f.id?'পরিবর্তন সংরক্ষণ':'নোট সংরক্ষণ'}</button></div><input placeholder="নোট খুঁজুন" value=${find} onInput=${e=>setFind(e.target.value)}/>${list.length?list.map(n=>html`<div key=${n.id} class="card pop pre"><b>${n.title}</b><small>শ্রেণি ${bn(n.cls)}, ${n.sub}, ${n.ch}</small><p>${n.body}</p><div class="row pop"><button class="chip" onClick=${()=>{set({cls:n.cls,sub:n.sub,ch:n.ch});setF(n);window.scrollTo(0,0)}}>সম্পাদনা</button><button class="chip" onClick=${()=>{if(del!==n.id)return setDel(n.id);setNotes(notes.filter(y=>y.id!==n.id));if(f.id===n.id)setF({title:'',body:''});alertBar('মুছে ফেলা হয়েছে')}}>${del===n.id?'নিশ্চিত মুছুন':'মুছুন'}</button>${dl&&html`<button class="chip" onClick=${()=>dl.save({filename:'note-'+n.id+'.txt',data:n.title+'\n\n'+n.body}).catch(()=>alertBar('ডাউনলোড হয়নি'))}>ডাউনলোড</button>`}</div></div>`):html`<${Empty} t="কোনো নোট নেই।"/>`}</div>`}

const Bars=({title,g})=>html`<div class="card pop"><h2>${title}</h2>${g.map(([k,v])=>html`<div key=${k}>${k}: ${bn(v)}%<div class="bar"><i style=${{width:v+'%'}}></i></div></div>`)}</div>`;
function Progress(){
 const h=store.get('history',[]);if(!h.length)return html`<${Empty} t="একটি পরীক্ষা জমা দিলে এখানে অগ্রগতি দেখা যাবে।"/>`;
 const group=pairs=>{const m={};pairs.forEach(([k,ok])=>{m[k]=m[k]||[0,0];m[k][0]+=ok;m[k][1]++});return Object.entries(m).map(([k,[a,b]])=>[k,Math.round(a*100/b)])};
 const items=h.flatMap(r=>r.items.map(i=>[`${r.sub} (${bn(r.cls)}): ${i[0]}`,i[1]])),subj=group(h.flatMap(r=>r.items.map(i=>[r.sub,i[1]]))),chap=group(items),weak=chap.filter(c=>c[1]<60);
 const avg=Math.round(h.reduce((s,r)=>s+r.right*100/r.total,0)/h.length),pc=Math.round(items.filter(i=>i[1]).length*100/items.length);
 return html`<div><div class="card"><p>সম্পন্ন পরীক্ষা: ${bn(h.length)}</p><p>গড় নম্বর: ${bn(avg)}%</p><p>সঠিক উত্তরের হার: ${bn(pc)}%</p><b>${avg>=80?'দারুণ করছ, ধরে রাখো!':avg>=50?'ভালো এগোচ্ছ!':'চেষ্টা চালিয়ে যাও, অনুশীলনে উন্নতি হবে।'}</b></div><${Bars} title="বিষয়ভিত্তিক" g=${subj}/><${Bars} title="অধ্যায়ভিত্তিক সঠিকতা" g=${chap}/><div class="card pop"><h2>দুর্বল বিষয়</h2><p>${weak.length?weak.map(w=>w[0]).join(', '):'৬০%-এর নিচে কোনো অধ্যায় নেই।'}</p></div><div class="card pop"><h2>সাম্প্রতিক পরীক্ষা</h2>${h.slice(0,5).map(r=>html`<p key=${r.at}>${new Date(r.at).toLocaleDateString('bn-BD')}, ${r.sub}: ${bn(r.right)}/${bn(r.total)}</p>`)}</div></div>`}

function Tasks(){
 const [s,set]=useStored('plan',{exam:'',target:'',subs:[],tasks:[]}),[sub,setSub]=useState(''),[t,setT]=useState(''),[date,setDate]=useState(''),[show,setShow]=useState(0);
 const done=s.tasks.filter(x=>x.done).length,list=s.tasks.filter(x=>+x.done===show);
 const inp=(ph,v,f,type='text')=>html`<input type=${type} aria-label=${ph} placeholder=${ph} value=${v} onInput=${e=>f(e.target.value)}/>`;
 return html`<div class="card"><h2>আমার পরিকল্পনা</h2><div class="form"><label>পরীক্ষার তারিখ${inp('তারিখ',s.exam,v=>set({...s,exam:v}),'date')}</label>${inp('পড়ার লক্ষ্য',s.target,v=>set({...s,target:v}))}<div class="row">${inp('নতুন বিষয়',sub,setSub)}<button class="chip" onClick=${()=>{const v=sub.trim();if(v&&!s.subs.includes(v)){set({...s,subs:[...s.subs,v]});setSub('')}}}>যোগ</button></div><p>${s.subs.join(', ')||'কোনো বিষয় যোগ হয়নি।'}</p>${inp('আজকের কাজ',t,setT)}${inp('কাজের তারিখ',date,setDate,'date')}<button class="btn" onClick=${()=>{if(!t.trim())return alertBar('কাজটি লিখুন');set({...s,tasks:[...s.tasks,{id:Date.now(),t:t.trim(),date,done:false}]});setT('');alertBar('যোগ হয়েছে')}}>কাজ যোগ করুন</button></div><p>অগ্রগতি ${bn(done)}/${bn(s.tasks.length)}</p><div class="bar"><i style=${{width:(s.tasks.length?done*100/s.tasks.length:0)+'%'}}></i></div><${Chips} items=${[[0,'বাকি'],[1,'সম্পন্ন']]} v=${show} set=${setShow}/>${list.length?list.map(x=>html`<label key=${x.id} class="row pop"><input type="checkbox" style=${{width:'auto'}} checked=${x.done} onChange=${()=>set({...s,tasks:s.tasks.map(y=>y.id===x.id?{...y,done:!y.done}:y)})}/>${x.t} ${x.date}</label>`):html`<${Empty} t="এই তালিকায় কোনো কাজ নেই।"/>`}</div>`}

STUDENT.unshift(T('classes','🏫','#6ee7b7','শ্রেণি ও বিষয়','অধ্যায় ধরে পড়ো'),T('bank','🗂️','#93c5fd','প্রশ্ন ব্যাংক','পাঁচ ধরনের প্রশ্ন'),T('practice','🎯','#fda4af','অনুশীলন','সঙ্গে সঙ্গে উত্তর যাচাই'),T('mynotes','📒','#fcd34d','আমার নোট','লিখে সংরক্ষণ করো'));
Object.assign(MODULES,{classes:Classes,bank:Bank,quiz:Exam,practice:Practice,mynotes:MyNotes,progress:Progress,planner:()=>html`<div><${Tasks}/><h2 class="pop">নমুনা রুটিন</h2><${Planner}/></div>`});
document.head.insertAdjacentHTML('beforeend','<style>textarea{font:inherit;width:100%;padding:11px;border:1px solid #cfd8d5;border-radius:12px}.opt{display:block;width:100%;text-align:left;margin-top:8px;padding:10px;border:1px solid var(--l);border-radius:12px}.opt.on{border-color:var(--g);background:var(--s)}.opt.good{background:#d1fae5;border-color:var(--g)}.opt.bad{background:#fef2f2;border-color:#b42318}.pre{white-space:pre-line}.bar{height:8px;background:var(--s);border-radius:8px;margin:4px 0 10px}.bar i{display:block;height:100%;background:var(--g);border-radius:8px}button:disabled{opacity:.5}.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:90px;z-index:9;background:#24292f;color:#fff;padding:8px 16px;border-radius:10px}@media print{header,nav,button,input,textarea,select{display:none!important}}</style>');

