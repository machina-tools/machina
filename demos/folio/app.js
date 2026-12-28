'use strict'
const $=s=>document.querySelector(s), root=$('#app'), modal=$('#modal')
const esc=v=>String(v??'').replace(/[<>"'&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))
const paths={
 overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 users:'M14 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1 M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 4a3.5 3.5 0 0 1 0 7 M17 14q5 1 5 6',
 history:'M3 11a9 9 0 1 1 2 7 M3 5v6h6 M12 7v5l3 2',
 compare:'M3 7h17l-4-4 M21 17H4l4 4 M20 7l-4 4 M4 17l4-4',
 person:'M20 21a8 7 0 0 0-16 0 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2 M7 10V7a5 5 0 1 1 10 0v3 M12 14v3',
 add:'M12 5v14 M5 12h14',right:'M5 12h14m-6-6 6 6-6 6',next:'M9 6l6 6-6 6',prev:'M15 6l-6 6 6 6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5',
 check:'M5 12l5 5 9-10',safe:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8.7 11.7l2.4 2.4 4.5-5',
 pen:'M4 16L16 4q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z M14 6l4 4',
 exit:'M10 4H4v16h6 M9 12h12l-4-4m4 4-4 4',close:'M6 6l12 12M18 6 6 18',
 arrow:'M6 18L18 6M7 6h11v11',calendar:'M3 6h18v15H3z M7 3v5M17 3v5M3 11h18',
 menu:'M3 5h18M3 12h18M3 19h18',down:'M6 9l6 6 6-6',play:'M6 4l13 8-13 8z',
 database:'M4 6a8 3 0 1 0 16 0 8 3 0 0 0-16 0 M4 6v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
 stack:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 mail:'M3 5h18v14H3z M3 6l9 7 9-7',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',
 pause:'M8 5v14M16 5v14', warn:'M12 4 2 21h20z M12 10v4m0 3v.2',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v6M12 7v.1'
}
const icon=(k,n=18)=>`<svg class="icon" aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const brand=`<div class="brand"><svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true"><path fill="#ff754d" d="M2 10 13 2h22L24 10zM2 15h25l-11 8H2zM2 27h11L2 35z"/></svg>Folio</div>`
const button=(act,body,cls='',attrs='')=>`<button type="button" data-do="${act}" class="${cls}" ${attrs}>${body}</button>`
const jump=(id,text,ic)=>`<a href="#${id}" class="navlink ${page===id?'active':''}">${icon(ic,19)}${text}</a>`
const palettes=[['#ffdbc4','#ffc499','#283145','#5759a7'],['#cde9ff','#ebaf80','#744435','#265072'],['#d7e8d2','#bc7548','#302337','#a13f2e'],['#f5d6dd','#e9a978','#422820','#12615c'],['#dcd7fa','#efb396','#963c24','#30477e'],['#f4dfb8','#ae6643','#352643','#7b4663']]
function avatar(person){
 const i=person.avatar,[bg,skin,hair,shirt]=palettes[i%6],long=[0,2,4,7,9,11].includes(i)
 return `<svg class="face" aria-hidden="true" viewBox="0 0 48 48">
 <rect width="48" height="48" fill="${bg}"/>
 <path fill="${hair}" d="M12 22Q9 6 24 6Q39 5 36 24${long?'L40 40H8Z':'L34 26H14Z'}"/>
 <path fill="${shirt}" d="M4 50Q6 34 24 34Q42 34 44 50"/>
 <rect x="20" y="27" width="8" height="11" rx="4" fill="${skin}"/>
 <ellipse cx="24" cy="21" rx="11" ry="13" fill="${skin}"/><path fill="${hair}" d="${i%3===0?'M12 22Q11 4 25 6Q38 6 36 21Q29 18 26 12Q20 19 12 22':'M12 21Q9 11 15 9Q15 3 25 5Q39 5 36 22L30 14Q23 19 16 15Z'}"/>
 <g fill="#302739"><circle cx="19.8" cy="22.5" r="1"/><circle cx="28.2" cy="22.5" r="1"/></g>
 <path d="M21 28q3 2.6 6 0" fill="none" stroke="#7d352d" stroke-linecap="round"/>
 ${i%4===1?'<path d="M14 21h8v4h-8zM26 21h8v4h-8zM22 22h4" fill="none" stroke="#332c42"/>':''}</svg>`
}
const badge=m=>`<span class="badge ${m.status.toLowerCase()}">${m.status}</span>`
let data,me,admin,page,dialogId=null,term='',filter='All',num=0,limit=6,toastId,busy=false
const find=id=>data.people.find(p=>p.id===Number(id))
function when(t){
 const s=Math.max(0,Math.floor(Date.now()/1000)-t)
 return s<60?'Just now':s<3600?Math.floor(s/60)+'m ago':s<86400?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'
}
function notify(text){
 const toast=$('#toast');clearTimeout(toastId);toast.textContent=text;toast.hidden=false
 toastId=setTimeout(()=>toast.hidden=true,3200)
}
// Public, synthetic workspace. No remote storage, network calls or real accounts.
const browserStore=(()=>{
 const key='machina.folio.demo.v1'
 const clock=()=>Math.floor(Date.now()/1000)
 const verify=(condition,msg)=>{if(!condition)throw Error(msg)}
 const line=(t,n=70)=>{
   verify(typeof t==='string' && t.trim().length && t.length<=n,'Please enter a valid value.')
   return t.trim()
 }
 const address=t=>{
   const email=line(t,120).toLowerCase()
   verify(/^[^\s@]+@(?:[\w.-]+\.test|example\.(?:org|net|com))$/.test(email),'Use a sample address ending in @example.com or .test.')
   return email
 }
 const bytes=x=>new TextEncoder().encode(x)
 async function verifier(value,salt=crypto.randomUUID()){
   verify(typeof value==='string' && value.length>=10 && value.length<=72,'Please use a made-up password of 10 to 72 characters.')
   const material=await crypto.subtle.importKey('raw',bytes(value),'PBKDF2',false,['deriveBits'])
   const params={name:'PBKDF2',salt:bytes(salt),hash:'SHA-256',iterations:600000}
   const result=new Uint8Array(await crypto.subtle.deriveBits(params,material,256))
   return {salt,match:Array.from(result).join('-')}
 }
 async function matches(p,t){
   return !!p?.proof && (await verifier(t,p.proof.salt)).match===p.proof.match
 }
 function log(s,id,actor,kind,detail,ago=0){
   s.events.unshift({seq:++s.seq,subject:id,actor,kind,detail,stamp:clock()-ago})
 }
 function seed(){
   const now=clock()
   const s={uid:1,space:crypto.randomUUID(),until:now+8*3600,people:[],events:[],seq:0}
   const samples=[["Ivy Chen", "London", "Workspace owner", "62"], ["Leo Fox", "Milan", "Product designer", "40"], ["Maya Singh", "Mumbai", "Account manager", "26"], ["Jon Bell", "Boston", "Data analyst", "17"], ["Nora Ellis", "Dublin", "Product manager", "15"], ["Sam Costa", "Lisbon", "Developer", "12"], ["Owen Park", "Seoul", "Support lead", "9"], ["Emma Cole", "Austin", "Writer", "8"], ["Aarav Rao", "Pune", "Operations", "6"], ["Luna Silva", "Porto", "Product designer", "4"], ["Theo Hart", "Paris", "Developer", "3"], ["Alice Roy", "Lyon", "Product lead", "2"]]
   samples.forEach(([name,location,title,days],i)=>{
     const id=i+1,paused=[4,8].includes(i),email=name.toLowerCase().replace(' ','.')+'@folio.test'
     s.people.push({id,name,email,location,title,avatar:i,role:i?'Member':'Admin',status:paused?'Paused':'Active',version:1,joined:now-days*86400})
     log(s,id,id,'Joined','Account created',days*86400)
     if(paused)log(s,id,1,'Paused','Access paused by Ivy Chen',7*3600)
   })
   const pool=[2,3,4,6,7,8,11,12]
   ;[1,3,2,6,3,4,5].forEach((count,d)=>{
     for(let j=0;j<count;j++){
       const id=pool[(d+j+2)%8]
       s.people[id-1].version++
       log(s,id,id,'Profile saved',j%2?'Display name updated':'Location updated',(6-d)*86400+[18000,9100,5400,2100,1800,180][j])
     }
     for(let j=0;j<[0,1,1,0,2,0,1][d];j++){
       const id=pool[(d+j+3)%8]
       log(s,id,id,'Conflict stopped','Older edit rejected, latest values kept',(6-d)*86400+870+j*300)
     }
   })
   return s
 }
 function update(row,fields,expected){
   if(row.version!==expected)return false
   Object.assign(row,fields)
   row.version++
   return true
 }
 function compare(){
   function run(protect){
     const ivy={location:'London',version:1},leo={location:'Milan',version:1}
     const old={...ivy}
     update(ivy,{location:'Rome'},ivy.version)
     const blocked=!update(ivy,{location:old.location},protect?old.version:ivy.version)
     return {ivy,leo,blocked}
   }
   return {before:run(false),after:run(true)}
 }
 async function apply(s,input){
   const {op,id,version}=input
   const user=s.people.find(x=>x.id===s.uid),owner=user?.role==='Admin'
   if(op==='logout'){s.uid=null;return}
   if(op==='sample'||op==='login'){
     const p=op==='sample'?s.people[input.as==='owner'?0:1]:s.people.find(x=>x.email===address(input.email))
     verify(op==='sample'||await matches(p,input.password),'Email or password is incorrect.')
     verify(p.status==='Active','This demo account is paused.')
     s.uid=p.id
     log(s,p.id,p.id,'Signed in','New session started')
     return
   }
   function unique(except){
     const email=address(input.email)
     verify(!s.people.some(x=>x.id!==except && x.email===email),'That email is already in use.')
     return email
   }
   if(op==='register'||op==='add'){
     verify(op==='register'?!user:owner,'Check the demo role and try again.')
     verify(s.people.length<100,'This demo has reached 100 members. Reset the sample data to start over.')
     const added=s.people.length+1
     const p={id:added,name:line(input.name),email:unique(),title:line(input.title||'Team member'),location:'Unspecified',
       avatar:added%12,role:'Member',status:'Active',version:1,joined:clock(),proof:await verifier(input.password)}
     s.people.push(p)
     log(s,added,user?.id||added,'Joined',owner?'Added by administrator':'Registration completed')
     if(!owner)s.uid=added
     return {added}
   }
   verify(user?.status==='Active','Please sign in again.')
   if(op==='compare')return {comparison:compare()}
   const row=s.people.find(p=>p.id===id)
   verify(row&&(owner||row===user),'Select your own profile.')
   function conflict(){
     log(s,id,s.uid,'Conflict stopped','Older edit rejected, latest values kept')
     return {conflict:true}
   }
   if(row.version!==version)return conflict()
   if(op==='profile'){
     const fields={name:line(input.name),location:line(input.location,60),title:line(input.title)}
     const labels={name:'Display name',location:'Location',title:'Job title'}
     const changed=Object.keys(fields).filter(k=>fields[k]!==row[k]).map(k=>labels[k]+' · '+row[k]+' → '+fields[k])
     verify(changed.length,'Change at least one field before saving.')
     if(!update(row,fields,version))return conflict()
     log(s,id,s.uid,'Profile saved',changed.join(' / '))
   }else if(op==='status'){
     verify(owner&&row!==user,'Only an admin can change access for another member.')
     const pause=row.status==='Active'
     update(row,{status:pause?'Paused':'Active'},version)
     log(s,id,s.uid,pause?'Paused':'Reactivated','Access changed by administrator')
   }else if(op==='security'){
     verify(row===user,'Only edit your own sign-in details.')
     if(row.proof)verify(await matches(row,input.current),'Current password is incorrect.')
     const email=unique(id)
     verify(input.password||row.proof,'Set a test password for your first sign-in.')
     verify(input.password||email!==row.email,'Enter a new email or password.')
     const proof=input.password?await verifier(input.password):row.proof
     const detail=input.password?(email===row.email?'Password updated':'Email and password updated'):'Email updated'
     update(row,{email,proof},version)
     log(s,id,id,'Sign-in updated',detail)
   }else throw Error('Unsupported action.')
 }
 async function transaction(input){
   const raw=localStorage.getItem(key)
   let s=raw?JSON.parse(raw):null
   if(!s||s.until<=clock()||input?.op==='reset')s=seed()
   const change=input && input.op!=='reset'
   if(change)verify(data?.space===s.space && data.me===s.uid,'The demo session changed. Reload this tab.')
   const extra=change?await apply(s,input):{}
   s.events.sort((a,b)=>b.stamp-a.stamp||b.seq-a.seq)
   s.events.length=Math.min(500,s.events.length)
   localStorage.setItem(key,JSON.stringify(s))
   const result={space:s.space,me:s.uid,time:clock(),...extra}
   if(s.uid){
     const user=s.people.find(p=>p.id===s.uid),owner=user.role==='Admin'
     result.hasPassword=!!user.proof
     result.people=s.people.filter(p=>owner||p.id===s.uid).map(({proof,...p})=>p)
     result.events=s.events.filter(e=>owner||e.subject===s.uid).map(e=>({...e,author:s.people.find(p=>p.id===e.actor)?.name}))
   }
   return result
 }
 return input=>navigator.locks?navigator.locks.request(key,()=>transaction(input)):transaction(input)
})()

async function request(payload){
 const result=await browserStore(payload)
 data=result; me=result.me&&find(result.me);admin=me?.role==='Admin'
 return result
}
function field(name,label,value='',type='text',attrs=''){
 return `<label>${label}<input type="${type}" name="${name}" value="${esc(value)}" ${attrs}></label>`
}
const errorBox='<div class="error" role="alert" hidden></div>'
const save=label=>`<button class="primary" type="submit">${label}</button>`
const emailInput=v=>field('email','Email address',v,'email','placeholder="name@example.com" autocomplete="off" maxlength="120" required')
const passInput=(n,label,required=true)=>field(n,label,'','password','minlength="10" maxlength="72" autocomplete="off" '+(required?'required':''))
function signupFields(adminForm){
 return field('name','Full name','','text','placeholder="Taylor Reed" required maxlength="70"')+
 emailInput('')+(adminForm?field('title','Job title','','text','placeholder="Product designer" required maxlength="70"'):'')+
 passInput('password','Test password')+'<small>Use an example.com or .test address and a made-up password of at least 10 characters.</small>'
}
function auth(register=false){
 root.innerHTML=`<main class="auth"><div class="auth-card">${brand}<h1>${register?'Create account':'Welcome back'}</h1>
 <p>${register?'Create a member in this browser’s demo workspace.':'Use only a sample email and a made-up password. Changes stay in this browser.'}</p>
 <form data-form="${register?'register':'login'}">${register?signupFields(false):emailInput('')+passInput('password','Password')}
 ${errorBox}${save(register?'Create account':'Sign in')}</form>
 ${button(register?'loginForm':'signup',register?'Already registered? Sign in':'Create a test account','link')}
 <div class="divider">Quick access · sample users</div>
 <div class="dual">${button('owner','Demo admin')}${button('sample','Demo member')}</div></div></main>`
}
function layout(){
 return `<aside>${brand}<nav><small>Workspace</small>
 ${admin?jump('overview','Overview','overview')+jump('members','Members','users'):''}${jump('history','Change history','history')}
 ${jump('lab','Save comparison','compare')}<small>Personal</small>
 ${jump('profile','My profile','person')}${jump('security','Sign-in details','lock')}
 </nav><div class="sidebar-end">${jump('commesio','Commesio','stack')}
 ${button('guide',icon('info')+' Demo guide','navlink')}<div class="identity">${avatar(me)}<div><b>${esc(me.name)}</b><small>${me.role}</small></div>
 ${button('logout',icon('exit'),'bare','aria-label="Sign out" title="Sign out"')}</div></div></aside>
 <button class="shade" data-do="menu" aria-label="Close menu"></button>
 <div id="body"><header>${button('menu',icon('menu'),'bare mobile','aria-label="Open menu"')}
 <div class="crumb">${icon('stack',17)}Workspace ${icon('next',13)} <b>${({overview:'Overview',members:'Members',history:'Change history',lab:'Save comparison',profile:'My profile',security:'Sign-in details',commesio:'Commesio'})[page]}</b></div>
 <div class="spacer"></div><span class="live">Browser demo</span>
 ${button('watch','<svg aria-hidden="true" viewBox="0 0 16 16" height="14" width="14"><path fill="currentColor" d="M3 1l11 7-11 7z"/></svg>PHP &amp; MySQL · 37s','movie')}${button('guide',icon('info',19),'bare','aria-label="Demo guide"')}</header>
 <main id="content"></main></div>`
}
function heading(title,sub,actions=''){
 return `<div class="heading"><div><h1>${title}</h1><p>${sub}</p></div>${actions}</div>`
}
function spark(values,i){
 const max=Math.max(...values,1), min=Math.min(...values,0)
 const points=values.map((n,j)=>[j*19+2,37-32*(n-min)/(max-min)])
 const line=points.reduce((s,[x,y],j)=>j? s+' C'+(x-10)+' '+points[j-1][1]+' '+(x-8)+' '+y+' '+x+' '+y:'M'+x+' '+y,'')
 return `<svg class="spark" viewBox="0 0 123 46" role="img" aria-label="7 days, ${values.join(', ')}"><defs><linearGradient id="t${i}" x2="0" y2="1">
 <stop stop-color="currentColor" stop-opacity=".21"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
 <path d="${line}V46H2Z" fill="url(#t${i})"/><path d="${line}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="116" cy="${points[6][1]}" r="3" fill="currentColor"/></svg>`
}
function metrics(){
 const windowStart=data.time-7*86400
 const bars=(list,f)=>Array.from({length:7},(_,i)=>list.filter(v=>f(v)>windowStart+i*86400&&f(v)<=windowStart+(i+1)*86400).length)
 const edits=bars(data.events.filter(x=>x.kind==='Profile saved'),e=>e.stamp)
 const prevented=bars(data.events.filter(x=>x.kind==='Conflict stopped'),e=>e.stamp)
 const sum=a=>a.reduce((x,y)=>x+y,0)
 const joined=bars(data.people,p=>p.joined)
 return '<div class="grid metrics">'+[
 ['users','Members',data.people.length,data.people.filter(m=>m.status==='Active').length+' active · '+sum(joined)+' new',joined],
 ['pen','Profile updates',sum(edits),'Last 7 days',edits],['safe','Conflicts stopped',sum(prevented),'Last 7 days',prevented]
 ].map(([ic,label,v,cap,values],i)=>`<section class="panel metric accent${i}"><div class="row"><i>${icon(ic,17)}</i>${label}</div><div class="stat">${v}</div><small>${cap}</small>${spark(values,i)}</section>`).join('')+'</div>'
}
function person(m){return `<span class="person">${avatar(m)}<span><b>${esc(m.name)}</b><small>${esc(m.email)}</small></span></span>`}
function directory(){
 return `<section class="panel directory"><div class="section-title"><h2>Member directory</h2><span class="count">${data.people.length}</span></div>
 <div class="toolbar"><label class="search">${icon('search',17)}<input id="query" aria-label="Search members" placeholder="Search name or email" value="${esc(term)}"></label>
 <select id="filter" aria-label="Filter by status">${['All','Active','Paused'].map(x=>`<option value="${x}" ${x===filter?'selected':''}>${x==='All'?'All statuses':x}</option>`).join('')}</select></div>
 <div id="table"></div></section>`
}
function table(){
 const list=data.people.filter(m=>(filter==='All'||m.status===filter)&&[m.name,m.email,m.title,m.location].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
 num=Math.min(num,Math.max(0,Math.ceil(list.length/limit)-1))
 const start=num*limit,end=Math.min(start+limit,list.length)
 $('#table').innerHTML=`<div class="tr th"><span>Member</span><span class="role">Role</span><span>Status</span><span class="ver">Version</span><span></span></div>
 ${list.slice(start,end).map(m=>button('edit',person(m)+`<span class="role">${m.role}</span>${badge(m)}<span class="ver">v${m.version}</span>${icon('next',16)}`,'tr',`data-id="${m.id}"`)).join('')||'<p class="empty">No members match these filters.</p>'}
 <div class="tfoot"><small>${list.length?start+1:0}–${end} of ${list.length} members</small><span class="spacer"></span>
 ${button('previous',icon('prev',16),'square',`aria-label="Previous page" ${!num?'disabled':''}`)}
 ${button('next',icon('next',16),'square',`aria-label="Next page" ${end>=list.length?'disabled':''}`)}</div>`
}


function eventRow(e,short=false){
 const m=find(e.subject)
 const [ic,a]=({'Profile saved':['pen',0],'Conflict stopped':['safe',2],Joined:['add',1],'Sign-in updated':['lock',0],Paused:['pause',2],Reactivated:['check',1]})[e.kind]||['person',1]
 return `<div class="event accent${a}"><i>${icon(ic,15)}</i><div><b>${esc(e.kind)}</b><small>${esc(m.name)}${short?'':' · '+esc(e.detail)}</small>
 ${short?'':`<small>By ${esc(e.author)} · ${new Date(e.stamp*1000).toLocaleString('en-GB')}</small>`}</div>
 <time>${when(e.stamp)}</time></div>`
}
const feature=`<section class="feature"><svg class="art" viewBox="0 0 145 160" aria-hidden="true">
 <g transform="translate(36 10) rotate(15 50 62)">
 <rect x="14" y="0" width="87" height="112" rx="12" fill="#334365" stroke="#71809f"/>
 <rect x="24" y="10" width="67" height="32" rx="5" fill="#ffffff" opacity=".12"/>
 <path d="M25 57H84M25 68H75" stroke="#8794b1" stroke-width="4" stroke-linecap="round"/></g>
 <g transform="translate(10 35) rotate(-12 48 53)"><rect width="86" height="109" rx="11" fill="#feece0"/>
 <circle cx="43" cy="33" r="20" fill="#ffbe9d"/><circle cx="43" cy="28" r="7" fill="#df572f"/>
 <path d="M29 46c1-13 27-13 28 0q-14 14-28 0" fill="#df572f"/>
 <path d="M21 68H65M27 79H59M32 90H54" stroke="#e6ab8e" stroke-width="5" stroke-linecap="round"/></g>
 <path d="M99 81l25 9v20q-1 22-25 34-24-12-25-34V90Z" fill="#ff7246" stroke="#19253c" stroke-width="4"/>
 <path d="M89 111l7 7 14-16" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <div class="eyebrow">Interactive test</div><h2>Which edit wins?</h2>
 <p>Run the same save twice, with and without a version check.</p>
 <a href="#lab" class="btn">Compare saves ${icon('right',16)}</a></section>`
function home(){
 return heading(page==='overview'?'Account overview':'Members',page==='overview'?'Manage members and monitor profile changes.':'Select a member to review their details and access.',
 button('add',icon('add')+'Add member','primary'))+
 (page==='overview'?metrics()+'<div class="main-grid">'+directory()+`<div class="rail">${feature}<section class="panel activity"><div class="section-title"><h2>Recent changes</h2><a href="#history">View all ${icon('right',14)}</a></div>
 ${data.events.slice(0,5).map(e=>eventRow(e,true)).join('')}</section></div></div>`:directory())
}
function historyView(){
 return heading('Change history',admin?'Review changes across the workspace.':'Review activity on your account.',button('export',icon('download')+'Export JSON'))+
 `<section class="panel full"><div class="section-title"><h2>Account activity</h2><span class="spacer"></span><select id="kind" aria-label="Activity type"><option>All events</option>${[...new Set(data.events.map(e=>e.kind))].map(k=>`<option>${esc(k)}</option>`).join('')}</select></div><div id="events">${data.events.map(e=>eventRow(e)).join('')}</div></section>`
}
function edit(m){
 return `<form data-form="profile" data-id="${m.id}" data-version="${m.version}">
 <div class="row lead">${person(m)}<span class="spacer"></span>${badge(m)}</div>
 ${field('name','Display name',m.name,'text','required maxlength="70"')}
 ${field('title','Job title',m.title,'text','required maxlength="70"')}
 ${field('location','Location',m.location,'text','required maxlength="60"')}
 ${errorBox}<div class="row"><small>Version ${m.version}</small><span class="spacer"></span>${save('Save changes')}</div></form>
 ${admin&&me.id!==m.id?`<div class="divider">Access</div><div class="row"><small>${m.status==='Active'?'Pausing blocks sign-in.':'Sign-in is currently blocked.'}</small><span class="spacer"></span>
 ${button('toggle',m.status==='Active'?'Pause access':'Restore access','','data-id="'+m.id+'" data-version="'+m.version+'"')}</div>`:''}`
}
function myAccount(){
 const security=page==='security',first=!data.hasPassword
 const settings=`<form data-form="security" data-id="${me.id}" data-version="${me.version}">${emailInput(me.email)}
 ${first?'':passInput('current','Current password')}
 ${passInput('password',first?'Create a password':'New password (optional)',first)}
 ${passInput('confirm','Confirm new password',first)}
 <small>Only use sample addresses and a test password of at least 10 characters.${first?' This sample user also has a quick access button.':''}</small>
 ${errorBox}${save('Update sign-in details')}</form>`
 return heading(security?'Sign-in details':'My profile',security?'Update how you sign in to this demo.':'Changes are saved to your own member record.',button('logout',icon('exit')+'Sign out'))+
 `<div class="main-grid"><section class="panel padded">${security?settings:edit(me)}</section><div class="rail">${feature}
 <section class="panel activity"><div class="section-title"><h2>Your activity</h2></div>${data.events.filter(e=>e.subject===me.id).slice(0,3).map(e=>eventRow(e,true)).join('')}</section></div></div>`
}
function comparison(){
 return heading('Save comparison','One profile, two tabs and an older form that could overwrite a newer edit.')+
 `<section class="panel test-top"><div><div class="eyebrow">Profile update · Interactive demo</div><h2>Can an old tab undo a saved change?</h2><p>Both tabs open Ivy’s profile in London. The first tab saves Rome. The second tab then submits the older London form.</p></div>
 ${button('run',icon('play')+'Run comparison','primary')}</section>
 <div id="outcomes" aria-live="polite">${results()}</div>
 <div class="hint">${icon('database')}<span>This browser trial uses separate sample records. Watch the PHP &amp; MySQL recording to see the same test on the server.</span></div>`
}
function results(r){
 return `<div class="dual results">${['before','after'].map((key,i)=>{
 const v=r?.[key], ok=v&&v.ivy.location==='Rome'&&v.blocked&&v.leo.location==='Milan'
 return `<section class="panel padded result ${v?(ok?'good':'bad'):''}"><div class="eyebrow">${i?'After · Version check':'Before · Unconditional save'}</div>
 <h2>${v?(ok?'Newer edit preserved':'Newer edit lost'):(i?'Check the saved version':'Accept the last write')}</h2>
 ${[['Ivy Chen',v?.ivy],['Leo Fox',v?.leo]].map(([n,user],j)=>`<div class="row lead">${avatar({avatar:j})}<b>${n}</b><span class="spacer"></span><b>${user?esc(user.location):'—'}</b><small>${user?'v'+user.version:'Pending'}</small></div>`).join('')}
 <div class="verdict">${v?icon(ok?'safe':'warn')+ (ok?'Outdated form rejected. Rome is still saved.':'The older tab replaced Rome with London.'):'Run the comparison to see the saved values.'}</div></section>`
 }).join('')}</div>`
}
function related(){
 return heading('Commesio','A second project by Alessandro · Laravel, Inertia and React.')+
 `<section class="panel full companion"><div class="eyebrow">Business software · Italian interface</div><h2>Trace a job’s margin back to its costs</h2>
 <p>Use this English guide alongside the live Italian sample workspace. No credentials or real business data are needed.</p>
 ${[['Analisi commesse','Job profitability','Find this card on the dashboard. It separates profitable jobs from jobs with a loss.'],['In perdita','At a loss','Select this filter to see which jobs have higher costs than invoiced revenue.'],['Dettaglio','Job details','Open a job and look for Breakdown economico. Materials and supplier invoices roll up to total cost and margin.']].map(([it,en,why],i)=>`<div class="step"><b>0${i+1}</b><div><h3>${it} <span>· ${en}</span></h3><p>${why}</p></div></div>`).join('')}
 <a class="btn primary" target="_blank" rel="noopener noreferrer" href="https://app.commesio.it/demo">Open Commesio demo ${icon('arrow')}</a></section>`
}
function render(){
 document.body.classList.remove('showmenu')
 if(!me)return auth(location.hash==='#register')
 page=location.hash.slice(1)
 const views={profile:myAccount,security:myAccount,history:historyView,lab:comparison,commesio:related}
 if(admin)Object.assign(views,{overview:home,members:home})
 if(!Object.hasOwn(views,page))page=admin?'overview':'profile'
 limit=page==='members'?10:6
 root.innerHTML=layout()
 $('#content').innerHTML=views[page]()+'<footer>Folio · Sample data stored in this browser <span>Sample data only</span></footer>'
 if($('#table'))table()
}
modal.addEventListener("close",()=>{if(!modal.open){modal.replaceChildren();dialogId=null}})
function show(title,body,id=null){
 dialogId=id
 modal.innerHTML=`<div class="row"><h2 id="modal-heading">${title}</h2><span class="spacer"></span>${button('close',icon('close'),'bare','aria-label="Close"')}</div>${body}`
 if(!modal.open)modal.showModal()
}
function showMember(id){
 const m=find(id)
 show('Member details',edit(m)+'<div class="divider">Latest activity</div>'+data.events.filter(e=>e.subject===m.id).slice(0,3).map(e=>eventRow(e,true)).join(''),m.id)
}
function navigate(hash){
 if(modal.open)modal.close()
 if(location.hash==='#'+hash)render()
 else location.hash=hash
}
function resetFilters(){term='';filter='All';num=0}
window.addEventListener('hashchange',()=>{if(modal.open)modal.close();resetFilters();render();window.scrollTo(0,0)})
function stale(f){
 const current=find(f.dataset.id)
 const el=f.querySelector('.error');el.hidden=false
 el.innerHTML=`A newer version (v${current.version}) is already saved. Your form has not overwritten it. ${button('reload','Load latest version','link')}`
 el.scrollIntoView({block:'nearest'})
}
function failure(err,f){
 const el=f?.querySelector('.error')
 if(el){el.hidden=false;el.textContent=err.message}
 else notify(err.message)
}


document.addEventListener('submit',async e=>{
 e.preventDefault()
 const f=e.target
 if(busy||!f.dataset.form)return
 const op=f.dataset.form
 const input={op,...Object.fromEntries(new FormData(f))}
 if(f.dataset.id){input.id=Number(f.dataset.id);input.version=Number(f.dataset.version)}
 const submit=f.querySelector('[type=submit]')
 try{
  busy=true;submit.disabled=true
  if(op==='security'&&input.password!==input.confirm)throw new Error('Passwords do not match.')
  delete input.confirm
  const result=await request(input)
  if(result.conflict)return stale(f)
  modal.close()
  if(op==='login'||op==='register')navigate(admin?'overview':'profile')
  else if(op==='add'){resetFilters();history.replaceState(null,'','#members');render();showMember(result.added)}
  else render()
  notify(({add:'Member added.',profile:'Profile saved.',login:'Signed in.',register:'Your account is ready.',security:'Sign-in details updated.'})[op])
 }catch(err){failure(err,f)}finally{submit.disabled=false;busy=false}
})
document.addEventListener('input',e=>{
 if(e.target.id==='query'){term=e.target.value;num=0;table()}
})
document.addEventListener('change',e=>{
 if(e.target.id==='filter'){filter=e.target.value;num=0;table()}
 if(e.target.id==='kind')$('#events').innerHTML=data.events.filter(x=>e.target.value==='All events'||x.kind===e.target.value).map(x=>eventRow(x)).join('')
})
document.addEventListener('click',async e=>{
 if(e.target.closest('a.navlink'))document.body.classList.remove('showmenu')
 const b=e.target.closest('button[data-do]')
 if(!b||busy)return
 const act=b.dataset.do,id=Number(b.dataset.id)
 try{
  busy=true
  switch(act){
   case 'close':modal.close();break
   case 'menu':document.body.classList.toggle('showmenu');break
   case 'logout':await request({op:'logout'});navigate('login');break
   case 'owner':case 'sample':await request({op:'sample',as:act});navigate(admin?'overview':'profile');break
   case 'signup':navigate('register');break
   case 'loginForm':navigate('login');break
   case 'previous':num--;table();break
   case 'next':num++;table();break
   case 'edit':showMember(id);break
   case 'reload':{
    const open=modal.open
    await request();render()
    if(open&&me&&find(dialogId))showMember(dialogId)
    else modal.close()
    notify('Latest version loaded.');break
   }
   case 'add':show('Add a member',`<form data-form="add">${signupFields(true)}${errorBox}${save('Add member')}</form>`);break
   case 'toggle':{
    const result=await request({op:'status',id,version:Number(b.dataset.version)})
    render();showMember(id)
    if(result.conflict)stale(modal.querySelector('form'))
    break
   }
   case 'run':{
    b.disabled=true
    const result=await request({op:'compare'})
    if($('#outcomes')){
     $('#outcomes').innerHTML=results(result.comparison)
     $('#outcomes').scrollIntoView({block:'nearest',behavior:'smooth'})
     b.innerHTML=icon('compare')+'Run again'
    }
    break
   }
   case 'watch':{
    show('Folio · PHP &amp; MySQL',`<p>Recorded on PHP 8.4 and MySQL 8.4 with sample records. Try the same steps in this browser demo.</p>
     <video controls autoplay muted playsinline aria-label="Profile updates and stale edit checks with English captions" src="./walkthrough.mp4"></video>
     <p class="movie-end">37 seconds · English captions · No audio</p>`)
    break
   }
   case 'resetAsk':show('Reset sample data?',`<p>Remove your test accounts and edits from this browser and return to the original 12 members.</p><div class="reset-buttons">${button('close','Cancel')}${button('resetYes','Reset demo','primary')}</div>`);break
   case 'resetYes':await request({op:'reset'});resetFilters();navigate('overview');notify('Sample data restored.');break
   case 'guide':show('Try Folio',`<div class="guide"><p><b>1 · Test two accounts</b>Open a member, edit a location and save. Check the other member and reload the page.</p>
    <p><b>2 · Reproduce an outdated edit</b>Choose Save comparison to see what the browser keeps when an older tab saves last.</p>
    <p><b>3 · Test sign-in</b>Sign out, create a test account and change its email and password. Sign back in using the new details in this same browser.</p>
    <p><b>4 · See another project</b>Choose Commesio for a guided tour of a Laravel and React dashboard.</p>
    <small>Use invented details only. Changes stay in this browser and reset after eight hours on the next visit. The video shows the separate PHP and MySQL build.</small></div>
    ${admin?button('signupStart','Sign out & register a test member','primary'):''} ${button('resetAsk','Reset demo','link reset')}`);break
   case 'signupStart':await request({op:'logout'});navigate('register');break
   case 'export':{
    const selected=$('#kind').value
    const logs=data.events.filter(x=>selected==='All events'||x.kind===selected).map(e=>({...e,name:find(e.subject).name,stamp:new Date(e.stamp*1000).toISOString()}))
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([JSON.stringify(logs,null,2)],{type:'application/json'}))
    link.download='folio-history.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1200);break
   }
  }
 }catch(err){failure(err,modal.open?modal.querySelector('form'):null)}
 finally{busy=false;if(act==='run')b.disabled=false}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('showmenu')})
request().then(render).catch(()=>{root.innerHTML='<p class="load">Allow site storage to use this browser demo. <a href="./">Retry</a></p>'})
