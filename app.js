'use strict'
const $ = id => document.getElementById(id)
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pad = n => String(n).padStart(2,'0')
const dateKey = (d=new Date()) => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
const day = (id,n=0) => { const d=new Date(id+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d) }
const shortDate = (id,opts={weekday:'short',month:'short',day:'numeric'})=>new Date(id+'T12:00:00').toLocaleDateString('en-US',opts)
const repo='https://github.com/abhir4j/stacktrail'
const storageKey='stacktrail-v1'
const defaults=()=>({v:1,name:'',role:0,dark:false,short:false,started:dateKey(),lang:{},skills:{},daily:{},links:{},notes:{},saved:[],games:[0,0,0],events:{},builds:{}})
const isLink=s=>/^https:\/\/github\.com\/[a-zA-Z0-9-]+\/[\w.-]+\/?$/.test(s)&& !/\/\.{1,2}\/?$/.test(s)
function valid(d){
 const record=o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>/^[\w-]+$/.test(k)&&!Object.hasOwn(Object.prototype,k))
 return d?.v===1&&Number.isInteger(d.role)&&tracks[d.role]&&typeof d.name==='string'&&typeof d.short==='boolean'&&typeof d.dark==='boolean'&&
 /^\d{4}-\d\d-\d\d$/.test(d.started)&&Number.isFinite(Date.parse(d.started))&&
 ['lang','skills','daily','links','notes','events','builds'].every(k=>record(d[k]))&&
 Object.values(d.lang).every(l=>Object.hasOwn(languages,l))&&Object.values(d.links).every(l=>typeof l==='string'&&isLink(l))&&
 Object.values(d.notes).every(n=>typeof n==='string')&&Object.values(d.daily).every(n=>Number.isInteger(n)&&n>=0&&n<=31)&&
 Object.values(d.events).every(v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v))&&
 Array.isArray(d.saved)&&d.saved.every(k=>Object.hasOwn(resources,k))&&Array.isArray(d.games)&&d.games.length===3&&d.games.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=games[i][4].length)
}
let state=defaults(), page='home', today=dateKey(), selected=today, volatile=false
try{const d=JSON.parse(localStorage.getItem(storageKey));if(valid(d))state=d}catch{volatile=true}
const track=()=>tracks[state.role]
const language=()=>state.lang[state.role]||track()[3]
const groups=()=>[...foundation,[track()[4],track()[1],track()[5]],...advanced]
const sid=(a,b)=>'s'+a+'-'+b+(a===3?'-'+state.role:'')
const pid=i=>state.role+'-'+i
const pages={home:'Overview',map:'Roadmap',game:'Practice lab',project:'Projects',journal:'Journal',books:'Resources',save:'Bookmarks'}
let toastId, filter='All', expanded=null, chosenGame=null, gameLog=[], draft={}, pendingImport=null, timer=null
function toast(t){clearTimeout(toastId);$('alerts').textContent=t;$('alerts').className='show';toastId=setTimeout(()=>$('alerts').className='',2900)}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));volatile=false}catch{volatile=true;toast('Device storage unavailable. Export your progress in Settings.')}}
function event(k,on=true){if(on)state.events[k]=today;else delete state.events[k]}
function action(a,body,cls='btn',label='',attrs=''){
 return `<button type="button" class="${cls}" data-act="${a}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''} ${attrs}>${body}</button>`
}
const ib=(a,ic,label)=>action(a,icon(ic,18),'icon-btn',label)
const out=(url,title,cls='textlink')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${title} ${icon('up',15)}</a>`
const tile=(ic,i=0)=>`<span class="tile c${i%6}">${icon(ic,21)}</span>`
const count=n=>n.toString(2).split('1').length-1
const bits=id=>state.daily[id]||0
function openDialog(title,body,cls=''){
 let m=$('modal');m.className=cls
 m.innerHTML=`<div class="dialoghead"><h2 id="dialog-title">${title}</h2>${ib('close','close','Close')}</div>${body}`
 if(!m.open)m.showModal();m.scrollTop=0
}
const close=()=>$('modal').close()
function navigate(k){
 close();document.body.classList.remove('mobile-open')
 page=Object.hasOwn(pages,k)?k:'home'
 if(location.hash!=='#'+page)history.pushState(null,'','#'+page)
 filter='All';expanded=null;chosenGame=null;selected=today
 render();window.scrollTo(0,0);$('main').focus({preventScroll:true})
}
function shell(){
 document.documentElement.dataset.theme=state.dark?'dark':'light'
 document.title=pages[page]+' · Stacktrail'
 const nav=k=>`<a class="navitem ${page===k?'current':''}" ${page===k?'aria-current="page"':''} href="#${k}" data-act="nav:${k}">${icon(k,19)}${pages[k]}${k==='save'&&state.saved.length?' <span class="badge">'+state.saved.length+'</span>':''}</a>`
 $('sidebar').innerHTML=`<a class="brand" data-act="nav:home" href="#home"><img width="34" height="34" src="logo.svg" alt="">Stacktrail</a>
 <nav><div class="rail-label">Workspace</div>${['home','map','game','project','journal'].map(nav).join('')}
 <div class="rail-label second">Library</div>${['books','save'].map(nav).join('')}</nav>
 <div class="rail-bottom"><a class="navitem" href="${repo}" target="_blank" rel="noopener">${icon('github',19)}GitHub repo ${icon('up',15)}</a>
 ${action('settings',icon('settings',19)+'Settings','navitem')}</div>`
 $('top').innerHTML=`<div class="row crumb">${action('collapse',icon('panel',19),'icon-btn','Toggle sidebar')}<a class="small-brand" data-act="nav:home" href="#home"><img src="logo.svg" width="24" height="24" alt="">Stacktrail</a><i></i><span>Workspace</span>${icon('next',15)}<strong>${pages[page]}</strong></div>
 <div class="row tools">${action('search',icon('search',17)+'<span>Search...</span><kbd>Ctrl K</kbd>','searchbar','Search Stacktrail')}
 <span id="mini"></span>${ib('theme',state.dark?'sun':'moon',state.dark?'Use light theme':'Use dark theme')}
 ${action('settings',state.name?esc(state.name.trim().slice(0,2).toUpperCase()):'<span class="bot"><i></i><b></b></span>','avatar','Profile and settings')}</div>`
 tick()
}
function render(){
 shell()
 $('main').innerHTML=({home:overview,map:roadmap,project:projects,journal:journal,books:library,save:library,game:lab}[page])()
}
function rotation(id=today){return ((Math.round((Date.parse(id)-Date.parse(state.started))/86400000)%42)+42)%42}
function tasks(id=today){
 const offset=rotation(id),i=offset%7,c=coding[i],n=network[offset],d=design[i],b=buildSteps[i]
 const j=track()[6].findIndex((_,idx)=>!state.links[pid(idx)]),p=track()[6][j<0?5:j]
 const read=['cf','netflix','express','ai','sre','secure','open'][i]
 const minutes=state.short?[20,15,5,15,5]:[120,30,15,60,15]
 return [
 ['code','Practice '+language(),c[0],c[1],c[2],languages[language()]],
 ['cube','Build from scratch',p[0]+' · '+b[0],p[1]+' '+b[1],'Save your change with a short explanation of what works.', 'open'],
 ['net','Networking',n[0],n[1],n[2],n[3]],
 ['design','System design',d[0],d[1],d[2],'architecture'],
 ['book','Read and reflect',resources[read][0],['Find an outage write-up. What made detection difficult?','Choose an engineering post. What constraint drove the design?','Trace an Express method into its implementation. Which module owns it?','Explain tokenization with two short phrases.','Pick a chapter about monitoring. Which signal would you alert on?','Choose a control. Which part of your project could benefit from it?','Review a contribution workflow. What would your first small change be?'][i],'In Journal, record one idea, one example and one question.',read]
 ].map((t,k)=>[...t,minutes[k]])
}
const duration=m=>m<60?m+' min':m%60?Math.floor(m/60)+'h '+m%60+'m':m/60+' hr'
function overview(){
 let done=count(bits(today)),list=tasks()
 return `<section class="hero">
 <div class="art"><img src="processor.svg" alt=""></div>
 <div class="hero-inner">
 <div class="overline"><span class="gold-dot"></span>Current path</div>
 <h1>${track()[0]}</h1>
 <p>${track()[2]}</p>
 <div class="actions">${action('start',(done===0?'Start learning':done===5?'Review roadmap':'Continue learning')+' '+icon('arrow',18),'btn primary')}${action('roles',icon('switch',17)+'Switch path','btn')}</div></div>
 </section>
 <div class="dashboard">
 <section class="panel plan">
 <div class="row split plan-head"><h2>Today’s plan</h2><span class="meta">${icon('calendar',15)}${shortDate(today)}</span></div>
 <div class="plan-meter"><span class="bar"><i style="width:${done*20}%"></i></span><small>${done} of 5</small></div>
 <div class="tasks">${list.map(([ic,title,sub,,,,m],i)=>`<div class="task ${bits(today)&(1<<i)?'done':''}">
 ${checkbox('toggle:'+i,!!(bits(today)&(1<<i)),title)}
 ${action('task:'+i,tile(ic,i)+'<span class="grow"><strong>'+title+'</strong><small>'+sub+'</small></span><span class="time">'+icon('clock',14)+duration(m)+'</span>'+icon('next',16),'taskbody')}</div>`).join('')}</div>
 <div class="plan-foot">${icon('clock',16)} <span>${duration(list.reduce((a,t,i)=>a+(bits(today)&(1<<i)?0:t[6]),0))} remaining</span>${action('settings','Edit schedule','textlink')}</div>
 </section>
 <div class="rightbar">${activity()}
 <section class="arcade"><img src="gamepad.svg" alt=""><div class="overline">${icon('game',18)} Practice lab</div><h2>Learn by playing</h2><p>Linux, Git and Docker</p>${action('nav:game','Play games '+icon('arrow',16),'btn yellow')}</section></div></div>`
}
function checkbox(a,on,title){
 return action(a,on?icon('check',14):'','check '+(on?'checked':''),title,'role="checkbox" aria-checked="'+on+'"')
}
function activity(){
 let totals={}
 for(let d of Object.values(state.events))totals[d]=(totals[d]||0)+1
 for(let [d,n] of Object.entries(state.daily))if(n)totals[d]=(totals[d]||0)+count(n)
 for(let [d,n] of Object.entries(state.notes))if(n.trim())totals[d]=(totals[d]||0)+1
 let streak=0;for(let d=totals[today]?today:day(today,-1);totals[d];d=day(d,-1))streak++
 let weekday=(new Date(today+'T12:00:00').getDay()+6)%7
 const first=day(today,-14*7-weekday)
 let cells='',months='',prevMonth='',days=0
 for(let i=0;i<105;i++){
  let d=day(first,i),hits=totals[d]||0,month=shortDate(d,{month:'short'})
  if(i%7===0&&month!==prevMonth&&i<98){months+=`<span style="grid-column:${i/7+1}">${month}</span>`;prevMonth=month}
  if(hits)days++
  let label=shortDate(d)+' · '+hits+(hits===1?' activity':' activities')
  cells+=d>today?'<span class="future"></span>':action('day:'+d,'','cell level'+Math.min(hits,4)+(d===today?' now':''),label)
 }
 return `<section class="panel activity">
 <div class="row split"><h2>Activity</h2><span class="streak">${icon('flame',16,'#ffad36')} ${streak} day streak</span></div>
 <div class="plot"><div></div><div class="months">${months}</div><div class="weekdays"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div><div class="cells">${cells}</div></div>
 <div class="legend"><span>${days} active day${days===1?'':'s'}</span><small>Less</small>${[0,1,2,3,4].map(n=>'<i class="level'+n+'"></i>').join('')}<small>More</small></div>
 </section>`
}

function pagehead(title,desc,extra=''){
 return `<div class="pagehead"><div><h1>${title}</h1><p>${desc}</p></div>${extra}</div>`
}
function roles(){
 openDialog('Choose your path',`<p>Each path has its own projects and specialisms. Your shared skills and daily activity stay with you.</p>
 ${tracks.map(([t,ic,d],i)=>action('role:'+i,tile(ic,i)+'<span class="grow"><strong>'+t+'</strong><small>'+d+'</small></span>'+icon(i===state.role?'check':'next',18),'option '+(i===state.role?'chosen':''))).join('')}`)
}
function resourceButton(key){
 const r=resources[key]
 return `<div class="resource-mini">${out(r[3],esc(r[0]))}${action('bookmark:'+key,icon('save',18,state.saved.includes(key)?'currentColor':'none'),'icon-btn','Toggle bookmark','aria-pressed="'+state.saved.includes(key)+'"')}</div>`
}
function task(i){
 const [ic,title,sub,detail,test,key,m]=tasks()[i],done=bits(today)&(1<<i)
 const week=Math.floor(rotation()/7)
 const pair=i===2?['Reveal a worked answer',networkAnswers[rotation()]]:recall[i]
 const active=timer?.i===i
 const extra=i===4?action('nav:journal','Write in journal '+icon('edit',15),'textlink'):i===1?action('nav:project','Open projects '+icon('next',15),'textlink'):''
 openDialog(title,`<div class="row">${tile(ic,i)}<div><strong>${sub}</strong><small>${duration(m)} · ${track()[0]}</small></div></div>
 <p>${detail}</p>${(i===0||i===3)&&week?`<p><strong>Week ${week+1} · ${weeks[week][0]}.</strong> ${weeks[week][1]}</p>`:''}<div class="tip"><strong>Check your work</strong><p>${test}</p></div>${extra}
 <details class="recall"><summary>${pair[0]}</summary><p>${pair[1]}</p></details>
 ${resourceButton(key)}
 <div class="row timer"><span id="clock" data-index="${i}">${pad(m)}:00</span>${action('timer:'+i,active&&timer.end?icon('pause',16)+'Pause':icon('play',15)+(active&&timer.left?'Resume':'Start timer'),'btn compact')}${ib('reset:'+i,'reset','Reset timer')}</div>
 ${active&&!timer.end&&!timer.left?'<small>Time’s up. Review your work before marking it complete.</small>':''}
 <div class="actions end">${action('toggle:'+i,done?'Mark incomplete':icon('check',17)+'Mark complete','btn primary')}</div>`)
 tick()
}
function tick(){
 if(!timer||!$('mini')){$('mini')&&($('mini').innerHTML='');return}
 const s=timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left
 const value=pad(Math.floor(s/60))+':'+pad(s%60)
 if(timer.end&&!s){
  timer.end=null;timer.left=0
  if($('modal').open&&$('clock')?.dataset.index===String(timer.i))task(timer.i)
  else toast('Time’s up. Review your work before marking it complete.')
 }
 if($('clock')?.dataset.index===String(timer.i))$('clock').textContent=value
 if($('mini').textContent!==value)$('mini').innerHTML=action('task:'+timer.i,value,'mini','Open focus timer')
}
function manage(i){
 if(timer&&timer.i!==i&&timer.end){openDialog('Switch focus?',`<p>Starting this timer will end your current session for ${tasks()[timer.i][1]}.</p><div class="actions">${action('task:'+timer.i,'Keep current')}${action('replace:'+i,'Start new timer','btn primary')}</div>`);return}
 if(timer?.i===i&&timer.end){timer.left=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.end=null}
 else {const left=timer?.i===i&&timer.left?timer.left:tasks()[i][6]*60;timer={i,left,end:Date.now()+left*1000}}
 task(i)
}
function roadmap(){
 let stages=groups(), ids=stages.flatMap((g,a)=>g[2].map((_,b)=>sid(a,b)))
 let completed=ids.filter(k=>state.skills[k]).length
 const first=stages.findIndex((g,a)=>g[2].some((_,b)=>!state.skills[sid(a,b)]))
 return pagehead('Roadmap',track()[0]+' · '+completed+' of '+ids.length+' skills completed',action('roles',icon('switch',16)+'Switch path'))+
 `<div class="bar huge"><i style="width:${100*completed/ids.length}%"></i></div>
 <div class="stages">${stages.map(([title,ic,lessons],a)=>{
 const active=expanded===null?(first<0?0:first)===a:expanded===a
 return `<section class="panel stage ${active?'expanded':''}">${action('stage:'+a,tile(ic,a)+'<span class="grow"><small class="mono">STAGE 0'+(a+1)+'</small><strong>'+title+'</strong></span><small>'+lessons.filter((l,b)=>state.skills[sid(a,b)]).length+' / '+lessons.length+'</small>'+icon(active?'down':'next',18),'stage-title','','aria-expanded="'+active+'"')}
 ${active?lessons.map(([t],b)=>`<div class="skill">${checkbox('skill:'+a+':'+b,!!state.skills[sid(a,b)],t)}${action('lesson:'+a+':'+b,t+icon('next',16),'lesson')}</div>`).join(''):''}</section>`}).join('')}</div>`
}
function lesson(a,b){
 const [title,k,content]=groups()[a][2][b]
 const game={'Linux and the shell':0,'Git and version control':1,'Docker images and containers':2}[title]
 openDialog(title,`<div class="overline">Stage 0${a+1} · ${groups()[a][0]}</div><p>${content}</p>
 ${game!==undefined?action('game:'+game,'Open '+games[game][0]+' game '+icon('game',18),'textlink'):''}
 ${resourceButton(title==='Pick one language'?languages[language()]:k)}
 <div class="actions end">${action('skill:'+a+':'+b,state.skills[sid(a,b)]?'Mark incomplete':icon('check',17)+'Complete skill','btn primary')}</div>`)
}
const milestones=['Define scope and example inputs','Build a working version','Test edge cases and failures','Document setup and demo']
function projects(){
 const n=track()[6].filter((_,i)=>state.links[pid(i)]).length
 return pagehead('Projects',track()[0]+' · '+n+' of 6 linked to GitHub',action('roles',icon('switch',16)+'Switch path'))+
 `<div class="grid">${track()[6].map(([t,d],i)=>`<section class="panel card">
 <div class="row split">${tile(['terminal','cube','db','net','stack','design'][i],i)}
 <span class="mono">${state.links[pid(i)]?'LINKED':'PROJECT 0'+(i+1)}</span></div><h2>${t}</h2><p>${d}</p>
 <div class="row split push"><small>${milestones.filter((_,k)=>state.builds[pid(i)+'-'+k]).length} / 4 steps</small>${action('brief:'+i,'Open project '+icon('arrow',16),'textlink')}</div></section>`).join('')}</div>`
}
function brief(i){
 const [t,d]=track()[6][i],url=state.links[pid(i)]
 openDialog(t,`<p>${d}</p>${milestones.map((m,k)=>`<div class="skill">${checkbox('build:'+i+':'+k,!!state.builds[pid(i)+'-'+k],m)}<span>${m}</span></div>`).join('')}
 <form id="linkform" data-id="${i}"><label>Repository URL<input id="url" type="url" placeholder="https://github.com/username/project" value="${esc(draft.url??url)}"></label>
 <small>Publish on GitHub, then paste the link here. Clear it to unlink.</small>
 <div class="actions split">${out(url||'https://github.com/new',url?'View repository':'New GitHub repo')}<button class="btn primary">Save link</button></div></form>`)
}
function library(){
 const saved=page==='save',entries=Object.entries(resources).filter(([k])=>!saved||state.saved.includes(k))
 const cats=['All',...new Set(entries.map(([,r])=>r[2]))]
 if(!cats.includes(filter))filter='All'
 return pagehead(pages[page],saved?'Your saved reading list on this device.':'Guides, codebases and engineering blogs for your practice.')+
 (entries.length?`<div class="filters">${cats.map(c=>action('filter:'+c,c,'btn compact '+(filter===c?'primary':''))).join('')}</div>
 <div class="grid">${entries.filter(([,r])=>filter==='All'||filter===r[2]).map(([k,[t,author,cat,url,desc]])=>`<section class="panel card">
 <div class="row split"><span class="mono">${cat} / ${author}</span>${action('bookmark:'+k,icon('save',18,state.saved.includes(k)?'currentColor':'none'),'icon-btn',state.saved.includes(k)?'Remove bookmark':'Bookmark')}</div>
 <h2>${t}</h2><p>${desc}</p><div class="push">${out(url,'Open resource')}</div></section>`).join('')}</div>`:
 `<section class="panel empty">${tile('save',2)}<h2>No bookmarks yet</h2><p>Use the bookmark icon on a lesson or resource to save it here.</p>${action('nav:books','Browse resources '+icon('arrow',16),'btn primary')}</section>`)
}
function journal(){
 const history=Object.keys(state.notes).filter(k=>state.notes[k].trim()&&/^\d{4}-\d\d-\d\d$/.test(k)&&Number.isFinite(Date.parse(k))).sort().reverse()
 let n=Object.values(state.events).filter(d=>d===selected).length
 return pagehead('Journal','Record what you learned, built and want to try next.',action('exportnotes',icon('download',16)+'Export Markdown'))+
 `<div class="journalgrid"><section class="panel card">
 <div class="row split dates">${ib('older','prev','Previous day')}<input type="date" aria-label="Journal date" id="jdate" max="${today}" value="${selected}">${action('newer',icon('next',18),'icon-btn','Next day',selected===today?'disabled':'')}</div>
 <p>${count(bits(selected))} daily tasks · ${n} other milestones</p>
 <textarea id="note" aria-label="Daily learning notes" placeholder="What did you learn today?&#10;&#10;What did you build or debug?&#10;&#10;What will you try next?">${esc(state.notes[selected])}</textarea>
 <div class="row split"><small id="save-status">${volatile?'Storage unavailable':'Autosaves on this device'}</small>${action('now','Today','textlink')}</div></section>
 <section class="panel card"><h2>Recent entries</h2><div id="entries">${history.length?history.map(d=>action('day:'+d,shortDate(d,{weekday:'short',day:'numeric',month:'short',year:'numeric'})+'<small>'+esc(state.notes[d].slice(0,55))+'</small>','entry '+(selected===d?'chosen':''))).join(''):'<p>Your first note will appear here when you finish writing.</p>'}</div></section></div>`
}
function lab(){
 const j=chosenGame
 if(j===null)return pagehead('Practice lab','Solve command-line challenges in a sandbox. Nothing runs on your machine.')+
 `<div class="grid">${games.map(([t,ic,d,key,list],i)=>`<section class="panel card"><div class="row split">${tile(ic,i)}<span class="mono">${state.games[i]} / ${list.length} LEVELS</span></div><h2>${t}</h2><p>${d}</p>
 <div class="bar"><i style="width:${state.games[i]/list.length*100}%"></i></div><div class="actions">${action('game:'+i,(state.games[i]===list.length?'Results':state.games[i]?'Continue':'Play')+' '+icon('arrow',16),'btn primary compact')}${out(resources[key][3],'Guide')}</div></section>`).join('')}</div>`
 const [t,ic,d,k,levels]=games[j],i=state.games[j],level=levels[i]
 return pagehead(t+' lab',d,action('nav:game','All games'))+
 `<div class="panel card"><span class="mono">${level?'LEVEL '+(i+1)+' OF '+levels.length:'ALL LEVELS COMPLETE'}</span>
 <h2>${level?esc(level[0]):'You finished the '+t+' lab.'}</h2>
 <div class="console" aria-live="polite"><pre id="log">${esc(gameLog.join('\n')||'Stacktrail / '+t+' simulator\n'+(level?'Enter a command below.':'All '+levels.length+' challenges complete.'))}</pre>
 ${level?'<form id="gameform"><b>$</b><input id="command" aria-label="Type a command" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160"><button class="btn yellow compact">Run</button></form>':''}</div>
 <div class="row split">${level?action('hint','Show hint','textlink'):action('replay','Play again','btn')}${out(resources[k][3],t+' guide')}</div>
 <p id="help"></p></div>`
}
function submitCommand(){
 const j=chosenGame,i=state.games[j],level=games[j][4][i],cmd=$('command').value.trim()
 const norm=s=>s.trim().replace(/\s+/g,' ').replace(/\s*\|\s*/g,'|')
 const ok=level[1].split(/\|(?! wc)/).some(a=>norm(a)===norm(cmd))
 gameLog.push('$ '+cmd,ok?level[2]+'\n✓ Level '+(i+1)+' complete':'Try again. Use the hint for the command this simulator accepts.')
 if(ok){state.games[j]++;event('game-'+j+'-'+i);save()}
 gameLog=gameLog.slice(-12)
 render();$('log').scrollTop=$('log').scrollHeight;$('command')?.focus()
}

function settings(){
 openDialog('Settings',`<form id="prefs">
 <label>Display name<input id="name" placeholder="Your name" maxlength="42" value="${esc(state.name)}"></label>
 <label>Programming language<select id="language">${Object.keys(languages).map(l=>'<option '+(l===language()?'selected':'')+'>'+l+'</option>').join('')}</select></label>
 <label>Daily practice<select id="schedule"><option value="regular">Full day · 4 hours</option><option value="short" ${state.short?'selected':''}>Busy day · 1 hour</option></select></label>
 <small>Full days include two hours of coding, a 30-minute build, 15 minutes of networking, an hour of design and 15 minutes of reading.</small>
 <div class="actions end"><button class="btn primary">Save settings</button></div></form>
 <hr><h3>Progress and privacy</h3><p>Progress lives in this browser. Export a backup before switching devices or clearing your browser data.</p><div class="actions">${action('backup','Export backup','btn compact')}${action('import','Import backup','btn compact')}</div>`)
}
function download(name,content){
 const blob=new Blob([content],{type:name.endsWith('json')?'application/json':'text/markdown;charset=utf-8'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('importer').onchange=async e=>{
 try{
 const file=e.target.files[0];if(!file)return
 if(file.size>8000000)throw Error()
 let d=JSON.parse(await file.text());if(!valid(d))throw Error()
 pendingImport=d;openDialog('Restore backup?',`<p>This replaces the progress saved in this browser with the ${tracks[d.role][0]} backup. Export your current data first if you want to keep it.</p><div class="actions">${action('backup','Export current')}${action('restore','Replace progress','btn primary')}</div>`)
 }catch{openDialog('Invalid backup','<p>Choose a Stacktrail JSON backup under 8 MB. Your current data is unchanged.</p>')}
 finally{e.target.value=''}
}
function search(q=''){
 let results=[
 ...Object.entries(pages).map(([k,t])=>[t,'Workspace','nav:'+k]),
 ...tracks.map(([t],i)=>[t,'Change path','role:'+i]),
 ...groups().flatMap(g=>g[2].map(([t],b)=>[t,'Skill','lesson:'+groups().findIndex(s=>s[0]===g[0])+':'+b])),
 ...track()[6].map(([t],i)=>[t,'Project','brief:'+i]),
 ...games.map(([t],i)=>[t,'Game','game:'+i]),
 ...Object.entries(resources).map(([k,[t,a]])=>[t,a,'resource:'+k])
 ].filter(([t,d])=>(t+' '+d).toLowerCase().includes(q.toLowerCase().trim()))
 $('results').innerHTML=results.map(([t,s,a])=>action(a,esc(t)+'<small>'+esc(s)+'</small>','result')).join('')||'<p>No matches. Try “Git”, “Docker” or “API”.</p>'
}
function openSearch(){
 openDialog('Search Stacktrail','<input id="query" aria-label="Search" placeholder="Search paths, skills, projects and resources…"><div id="results"></div>','searchmodal')
 search();$('query').focus()
}
function showDay(d){navigate('journal');selected=d;render()}
function refresh(closeModal=true){save();if(closeModal)close();render()}
function newDay(){
 if(today===dateKey())return
 const last=today;today=dateKey();if(selected===last)selected=today
 timer=null;close();render()
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]')
 if(!btn||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 if(today!==dateKey()){newDay();return}
 const [act,k,l]=btn.dataset.act.split(':'),i=Number(k),j=Number(l)
 switch(act){
 case 'collapse':document.body.classList.toggle(innerWidth<=880?'mobile-open':'collapsed');break
 case 'nav':navigate(k);break
 case 'close':close();break
 case 'theme':state.dark=!state.dark;save();shell();break
 case 'settings':document.body.classList.remove('mobile-open');settings();break
 case 'search':openSearch();break
 case 'roles':roles();break
 case 'role':state.role=i;timer=null;expanded=null;chosenGame=null;save();navigate('home');toast('Path selected · '+track()[0]);break
 case 'start':{const idx=tasks().findIndex((_,a)=>!(bits(today)&(1<<a)));if(idx<0)navigate('map');else task(idx);break}
 case 'task':task(i);break
 case 'toggle':
  state.daily[today]=bits(today)^(1<<i)
  if(timer?.i===i)timer=null
  refresh()
  if(bits(today)===31)toast('All five tasks complete. Capture what you learned in Journal.')
  break
 case 'timer':manage(i);break
 case 'replace':timer=null;manage(i);break
 case 'reset':timer=null;tick();task(i);break
 case 'stage':expanded=btn.getAttribute('aria-expanded')==='true'?-1:i;render();break
 case 'lesson':lesson(i,j);break
 case 'skill':{
  const id=sid(i,j);state.skills[id]=!state.skills[id];event(id,state.skills[id]);expanded=i;refresh();break
 }
 case 'brief':draft={};brief(i);break
 case 'build':{
  const id=pid(i)+'-'+j;draft.url=$('url').value;state.builds[id]=!state.builds[id];event('build'+id,state.builds[id]);save();render();brief(i);break
 }
 case 'resource':openDialog(esc(resources[k][0]),'<p>'+esc(resources[k][4])+'</p>'+resourceButton(k));break
 case 'bookmark':{
  const on=!state.saved.includes(k)
  state.saved=on?[...state.saved,k]:state.saved.filter(v=>v!==k)
  btn.innerHTML=icon('save',18,on?'currentColor':'none');btn.setAttribute('aria-pressed',String(on))
  save();render();if(!$('modal').open)toast(on?'Saved to bookmarks':'Bookmark removed');break
 }
 case 'filter':filter=k;render();break
 case 'day':showDay(k);break
 case 'older':selected=day(selected,-1);render();break
 case 'newer':if(selected<today)selected=day(selected,1);render();break
 case 'now':selected=today;render();break
 case 'game':navigate('game');chosenGame=i;gameLog=[];render();$('command')?.focus();break
 case 'replay':state.games[chosenGame]=0;gameLog=[];refresh();$('command').focus();break
 case 'hint':{
  const a=games[chosenGame][4][state.games[chosenGame]]
  $('help').textContent=a[3]+' Example command — '+a[1].split(/\|(?! wc)/)[0];break
 }
 case 'exportnotes':download('stacktrail-journal.md','# Learning journal\n\n'+Object.keys(state.notes).filter(k=>state.notes[k].trim()).sort().reverse().map(k=>'## '+k+'\n\n'+state.notes[k]).join('\n\n'));break
 case 'backup':download('stacktrail-'+today+'.json',JSON.stringify(state,null,2));break
 case 'import':$('importer').click();break
 case 'restore':if(pendingImport){state=pendingImport;pendingImport=null;timer=null;save();navigate('home');toast('Backup restored')}break
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='gameform'){submitCommand();return}
 if(e.target.id==='prefs'){
  state.name=$('name').value.trim();state.lang[state.role]=$('language').value
  const short=$('schedule').value==='short';if(state.short!==short)timer=null
  state.short=short;refresh();toast('Settings saved');return
 }
 if(e.target.id==='linkform'){
  const url=$('url').value.trim(),id=pid(e.target.dataset.id)
  if(url&&!isLink(url)){$('url').setCustomValidity('Use https://github.com/owner/repository');$('url').reportValidity();return}
  if(url)state.links[id]=url;else delete state.links[id]
  event('repo'+id,!!url);draft={};refresh();toast(url?'Repository linked':'Repository unlinked')
 }
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='query')search(el.value)
 if(el.id==='url')el.setCustomValidity('')
 if(el.id==='note'){
  state.notes[selected]=el.value;save()
  $('save-status').textContent=volatile?'Unable to save. Export your notes.':'Saved on this device'
  const temp=document.createElement('div');temp.innerHTML=journal();$('entries').innerHTML=temp.querySelector('#entries').innerHTML
 }
})
document.addEventListener('change',e=>{
 if(e.target.id==='jdate'&&e.target.value&&e.target.value<=today){selected=e.target.value;render()}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.body.classList.remove('mobile-open')
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
 if(e.key==='Enter'&&e.target.id==='query')$('results').querySelector('button')?.click()
})
$('veil').onclick=()=>document.body.classList.remove('mobile-open')
$('modal').addEventListener('click',e=>{
 if(e.target!==$('modal'))return
 const box=e.target.getBoundingClientRect()
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)close()
})
$('modal').addEventListener('close',()=>{if(!$('modal').open)$('modal').innerHTML=''})
function fromHash(){
 const p=location.hash.slice(1);page=Object.hasOwn(pages,p)?p:'home'
 close();filter='All';chosenGame=null;expanded=null;document.body.classList.remove('mobile-open');render()
}
window.addEventListener('hashchange',fromHash)
window.addEventListener('focus',()=>{newDay();tick()})
setInterval(()=>{newDay();tick()},1000)
save()
fromHash()
