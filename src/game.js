const $=q=>document.querySelector(q),dialog=$('dialog')
function resize(){$('#stage').style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1440,innerHeight/900)+')'}
onresize=resize;resize()
const fresh=()=>({e:['time'],asked:[0,0,0,0],room:0,mute:false,end:null,started:false})
let s=window.saved||fresh(),mode='title',who=0,line=0,file='time',digits='',attempt=[],ac,beat=0,playing=[],timer
const save=()=>window.webkit?.messageHandlers.save.postMessage(JSON.stringify(s))
const has=id=>s.e.includes(id)
function collect(id){if(!has(id))s.e.push(id);file=id;save()}
function sound(f,d,v=.03,delay=0,clip=false){
 if(!ac||s.mute)return
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay
 o.connect(g);g.connect(ac.destination);o.frequency.value=f
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.start(t);o.stop(t+d);if(clip)playing.push(o)
}
function wake(){
 if(ac){if(ac.state==='suspended')ac.resume();return}
 ac=new AudioContext()
 const b=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),a=b.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*.045
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter()
 src.buffer=b;src.loop=true;filter.frequency.value=1650;src.connect(filter);filter.connect(ac.destination);src.start()
}
setInterval(()=>{
 if(!ac||s.mute||document.hidden||mode==='audio')return
 let chord=[[73.42,174.61,220,261.63,329.63],[65.4,164.81,233.08,293.66,349.23],[58.27,174.61,220,261.63,293.66],[55,138.59,196,233.08,349.23]][(beat>>3)%4]
 if(beat%4===0)sound(chord[0],1.3,.07)
 if(beat%8===1)chord.slice(1).forEach((v,i)=>sound(v,2.4,.013,i*.042))
 if(beat%8===6)sound(chord[3],.65,.018)
 beat++
},395)
// The visible traces and playback share a cue sheet. Compare intervals and pitch.
const clips=[[0,3,7,10,15],[0,2,7,12,15],[0,3,7,10,15],[0,3,6,10,14]]
const pitch=[392,329.63,261.63,392,220]
function trace(canvas,k){
 let ctx=canvas.getContext('2d')
 ctx.fillStyle=k?'#b7c8ca':'#f35942'
 for(let x=0;x<670;x++){
  let h=1
  clips[k].forEach((at,j)=>{
   let r=x-14-at*39
   if(r>=0&&r<60)h+=32*Math.exp(-r/24)*Math.abs(Math.cos(r*pitch[j]*.002))
  })
  ctx.fillRect(x,38-h,1,2*h)
 }
}
function stop(){
 clearTimeout(timer);playing.forEach(o=>o.stop());playing=[]
 document.querySelectorAll('.wave').forEach(el=>el.classList.remove('active'))
}
function listen(i){
 stop()
 $('.w'+i).classList.add('active')
 clips[i].forEach((at,j)=>{sound(pitch[j],.61,.105,at*.18,true);sound(pitch[j]*2,.22,.025,at*.18,true)})
 timer=setTimeout(stop,3400)
}
const btn=(a,t,cl='')=>'<button data-act="'+a+'" class="'+cl+'">'+t+'</button>'
const photo=i=>'<div class="photo" style="--pos:'+pos(i)+'"></div>'
const pos=i=>(i%2*100)+'% '+(i>1?100:0)+'%'
const gap='<div class="space"></div>'
const count=i=>String(i+1).padStart(2,'0')
function header(){
 return '<header>'+btn('title','DEAD <em>AIR</em>','logo')+gap+[['search','Search'],['cast','Interviews'],['file','Evidence / '+s.e.length],['audio','Tape lab'],['verdict','Accuse']].map(([a,t])=>btn(a,t,mode===a||a==='cast'&&mode==='talk'?'active':a==='verdict'?'red':'')).join('')+'</header>'
}
const foot=(left='')=>'<footer>'+left+gap+btn('lead','Need a lead?')+'</footer>'
function modal(title,text,controls='',tag='WCR • Homicide'){
 dialog.innerHTML='<small>'+tag+'</small><h3>'+title+'</h3>'+text+controls+btn('close','Back','outline')
 if(!dialog.open)dialog.showModal()
}
function render(){
 stop();dialog.close()
 let html='',bg=''
 $('#music').textContent=s.mute?'♪  Off':'♪  On'
 if(['title','brief','end'].includes(mode)){
  html='<div class="full cover"></div><section class="opening">'
  if(mode==='title')html+='<small>WCR &nbsp; / &nbsp; 1040 AM &nbsp; • &nbsp; 1948</small><h1>DEAD <em>AIR</em></h1>'+btn('start',s.started?'Resume case':'Take the case','red')+(s.started?btn('restart','New case','outline'):'')
  if(mode==='brief')html+='<article><small>October 17 &nbsp; / &nbsp; 10:06 P.M.</small><h2>The last word</h2><p>At 9:42, a telephone operator heard Ray Mercer take a bullet. A minute later, half the city heard him ask for money on the radio.</p><p>Four people were inside the locked station with him. The chief wants a name by morning.</p><p>You want a name that will hold up in court.</p>'+btn('search','Enter the station','red')+'</article>'
  if(mode==='end')html+='<article><small>Final edition &nbsp; / &nbsp; October 18</small><h2>'+(s.end==='print'?'Front page':'A small correction')+'</h2><p>'+(s.end==='print'?'The morning paper runs the full file. Pike loses the station. A rival network hears June’s audition on the courthouse steps. By spring she has a show of her own. Ada gets a writing credit.':'You keep the audition out of the papers. Pike keeps the station. June leaves for Chicago. For a year the Sunday show still ends with “Written by Ray Mercer.”')+'</p><p>Moss pleads guilty. The relief fund recovers six thousand dollars. At the river, people are still sleeping in the school gym.</p><p>At nine forty-three the next night, you switch the radio off.</p>'+btn('review','Review case','outline')+btn('title','Title')+'</article>'
  html+='</section>'
 }else{
  html=mode==='inspect'?inspection():header()
  if(mode==='search'){
   let i=s.room
   html+='<div class="full scene" style="--pos:'+pos(i)+'"></div><div class="loc">WCR / '+rooms[i]+'</div>'
   spots[i].forEach(([id,x,y],j)=>{
    let ok=has(id==='safe'?'money':id)
    html+='<button class="spot '+(ok?'done':'')+'" style="left:'+x+'%;top:'+Math.min(y,83)+'%" data-act="find:'+id+'"><span>'+(ok?'✓':j+1)+'</span><i>'+(id==='safe'?'Wall safe':items[id][0])+'</i></button>'
   })
   html+=foot(rooms.map((r,j)=>btn('room:'+j,r,i===j?'active':'')).join(''))
  }
  if(mode==='cast'){
   bg='wide'
   html+='<section class="content"><small>Four witnesses &nbsp; / &nbsp; one shooter</small><h2>Interview room</h2><div class="lineup">'+cast.map(([n,r],i)=>btn('person:'+i,'<div class="crop">'+photo(i)+'</div><strong>'+n+'</strong><small>'+r+(has(rebuttals[i][1])?' • ✓':'')+'</small>')).join('')+'</div></section>'+foot('Question a witness. Challenge their story with evidence.')
  }
  if(mode==='talk'){
   const [name,role,...speech]=cast[who]
   html+='<div class="person">'+photo(who)+'<div class="caption"><small>'+role+'</small><h2>'+name+'</h2></div></div><div class="talk"><small>'+(line===3?'Statement revised':'On the record')+'</small><p>“'+(line===3?rebuttals[who][2]:speech[line])+'”</p>'+btn('ask:1','Your history with Ray'+(s.asked[who]&1?'   ✓':''))+btn('ask:2','Where were you at 9:42?'+(s.asked[who]&2?'   ✓':''))+btn('challenge',has(rebuttals[who][1])?'Review confrontation':'Present evidence','red')+'</div>'+foot(btn('cast','← All suspects'))
  }
  if(mode==='file'){
   bg='wide'
   html+='<section class="content file"><div class="index">'+s.e.map((id,i)=>btn('read:'+id,count(i)+'  '+items[id][0],file===id?'active':'')).join('')+'</div><article class="sheet"><small>Exhibit '+count(s.e.indexOf(file))+' &nbsp; / &nbsp; Case 48–106</small><h2>'+items[file][0]+'</h2><p>'+items[file][1]+'</p>'+(exhibits[file]?btn('view','Examine','red'):'')+btn('cast','Question a suspect')+'</article></section>'+foot(btn('search','Return to station'))
  }
  if(mode==='audio'){
   const ready=has('reel')&&has('air')
   html+='<section class="content"><small>Engineering &nbsp; / &nbsp; Monitor archive</small><h2>Voice check</h2>'
   if(!ready)html+='<p>Recover the rehearsal reel and off-air recording from the control room.</p>'+btn('room:1','Go to control','red')
   else html+='<p>Match the five piano notes before Ray speaks. Listen for the pauses or compare the peaks.</p>'+['9:43 broadcast','Take A','Take B','Take C'].map((n,i)=>'<div class="wave w'+i+'">'+btn('play:'+i,'▶  '+n,'play')+'<canvas width="670" height="76"></canvas>'+(!i?'':btn('compare:'+i,'Compare','outline'))+'</div>').join('')
   html+='</section>'+foot(has('match')?'Match entered into evidence':'')
  }
  if(mode==='verdict'){
   const q=theories[attempt.length]
   html+='<section class="content"><small>District attorney &nbsp; / &nbsp; Finding '+(attempt.length+1)+' of 5</small><h2>'+q[0]+'</h2><div class="guess">'+q[1].map((x,i)=>btn('answer:'+i,x)).join('')+'</div></section>'+foot(btn('file','Review evidence')+(attempt.length?btn('previous','← Previous'):''))
  }
  if(mode==='closing'){
   html='<div class="full cover"></div><section class="opening"><article><small>4:12 A.M. &nbsp; / &nbsp; Statement signed</small><h2>Six minutes</h2><p>“I set the pegs and went down the stairs. He had the phone in his hand. I thought I could still talk him out of it.”</p><p>Moss signs beneath his confession. The desk sergeant takes him away. Your editor friend calls for the story. He wants the audition, too.</p><p>June and Ada risked their jobs to tell you the truth.</p>'+btn('finish:print','Give him everything','red')+btn('finish:quiet','Protect the women','outline')+'</article></section>'
  }
 }
 $('#view').innerHTML='<main class="'+bg+'">'+html+'</main>'
 document.querySelectorAll('.wave canvas').forEach(trace)
 if(mode==='file')$('.index .active').scrollIntoView({block:'nearest'})
}
function lead(){
 const missing=spots.flat().find(([id])=>id!=='safe'&&!has(id))
 if(!has('air')||!has('reel'))return 'Start in the control room. Recover both recordings, then take them to the tape lab.'
 if(!has('match'))return 'In the tape lab, compare the spacing of the second and fourth peaks with the broadcast.'
 if(missing)return 'There is more to inspect in '+rooms[spots.findIndex(list=>list.includes(missing))]+'. Red circles mark unexamined details.'
 if(!has('money'))return 'Read the blotter impression alongside the anniversary script. The safe takes four digits. Include a leading zero for a single-digit month.'
 let i=rebuttals.findIndex(([,id])=>!has(id))
 if(i>=0)return 'Ask '+cast[i][0]+' about 9:42. Then present the '+items[rebuttals[i][0]][0].toLowerCase()+'.'
 return 'Compare the wet footprint with what you saw in the interview room. Read the exchange slip and the audition evidence to clear the other suspects. Then make your accusation.'
}
let detail,origin
function inspect(id,from='search'){
 detail=id;origin=from
 if(id!=='safe')collect(id)
 mode='inspect';render()
}
function inspection(){
 const [plate,quadrant,caption]=exhibits[detail]
 const safe=detail==='safe'
 const picture=detail==='water'?'print.png':'detail'+plate+'.png'
 const label=safe?'Wall safe':items[detail][0]
 const controls=safe?'<section class="lock"><small>Pike’s office</small><h2>Wall safe</h2><div id="digits">'+digits.padEnd(4,'_')+'</div><div class="keys">'+[1,2,3,4,5,6,7,8,9,0].map(n=>btn('key:'+n,n)).join('')+'</div>'+btn('unlock','Open','red')+btn('erase','Clear')+'</section>':''
 const extra=['air','reel'].includes(detail)?btn('audio','Tape lab'):''
 return '<section class="inspect '+(safe?'locked':'')+'"><div class="negative" title="Click to magnify" style="--pos:'+pos(quadrant)+';--size:'+(detail==='water'?'100%':detail==='desk'?'220%':'201%')+'"><div class="print" style="background-image:url('+picture+')"></div></div>'+controls+'<div class="slate"><small>'+(safe?'Director’s office':'Exhibit '+count(s.e.indexOf(detail)))+'</small><h3>'+label+'</h3></div><div class="remark">'+caption+'</div></section><footer>'+btn('close',origin==='file'?'← Evidence':'← '+rooms[s.room],'outline')+btn('zoom','Magnify')+gap+extra+btn('file','Case file','red')+'</footer>'
}
function magnify(x=50,y=50){
 const p=$('.print')
 p.style.transformOrigin=x+'% '+y+'%'
 const on=p.classList.toggle('magnified')
 $('[data-act="zoom"]').textContent=on?'Zoom out':'Magnify'
}
function action(raw){
 const [a,v]=raw.split(':'),i=Number(v)
 if(a==='play'){if(s.mute){s.mute=false;wake();save();$('#music').textContent='♪  On'}listen(i);return}
 stop()
 if(a==='sound'){s.mute=!s.mute;if(s.mute)ac?.suspend();else ac?.resume();save();$('#music').textContent=s.mute?'♪  Off':'♪  On';return}
 sound(148,.09)
 if(a==='close'){
  if(dialog.open)dialog.close()
  else if(mode==='inspect'){mode=origin;render()}
  return
 }
 if(a==='view')return inspect(file,'file')
 if(a==='zoom')return magnify()
 if(a==='restart')return modal('Reopen the case?','<p>Your current investigation and its findings will be replaced.</p>',btn('reset','Start over','red'))
 if(a==='reset'){s={...fresh(),mute:s.mute};file='time';mode='brief';s.started=true}
 if(a==='start'){mode=s.end?'end':s.started?'search':'brief';s.started=true}
 if(a==='review')mode='search'
 if(a==='lead')return modal('Desk sergeant','<p>'+lead()+'</p>')
 if(a==='title'||a==='search'||a==='cast'||a==='file'||a==='audio')mode=a
 if(a==='room'){s.room=i;mode='search'}
 if(a==='find'){
  if(v==='safe'&&!has('money')){digits='';return inspect('safe')}
  return inspect(v==='safe'?'money':v)
 }
 if(a==='key'||a==='erase'){
  digits=a==='erase'?'':(digits+v).slice(0,4)
  $('#digits').textContent=digits.padEnd(4,'_');return
 }
 if(a==='unlock'){
  if(digits==='0614')return inspect('money')
  digits='';$('#digits').textContent='Locked';return
 }
 if(a==='read')file=v
 if(a==='compare'){
  if(i===2){collect('match');render();return modal(items.match[0],'<p>'+items.match[1]+'</p>')}
  return modal('No match','<p>The spacing between the notes is different. Look at where the second and fourth notes fall.</p>')
 }
 if(a==='person'){mode='talk';who=i;line=0}
 if(a==='ask'){line=i;s.asked[who]|=i}
 if(a==='challenge'){
  if(has(rebuttals[who][1]))line=3
  else if(!(s.asked[who]&2))return modal('Get a statement','<p>Ask where the witness was at 9:42 before challenging their account.</p>')
  else return modal('Present one exhibit','<p>“'+cast[who][4]+'”</p><div class="list">'+s.e.map(id=>btn('show:'+id,items[id][0])).join('')+'</div>','',cast[who][0])
 }
 if(a==='show'){
  let [need,award]=rebuttals[who]
  if(v!==need)return modal('Statement stands','<p>This exhibit doesn’t directly contradict the witness. Look for something that disproves a specific claim.</p>',btn('challenge','Try another'))
  line=3;collect(award);render()
  return modal('New evidence','<p>'+items[award][0]+' added to your case file. Read the revised statement and check your exhibits.</p>','',cast[who][0])
 }
 if(a==='verdict'){
  const required=['money','desk','water','latch','script','ada','june','frank','edwin']
  if(!required.every(has))return modal('Build your case','<p>The prosecutor needs the money trail, the timing mechanism, the door evidence, Ray’s notes and a tested statement from each witness.</p><p>'+rebuttals.filter(([,id])=>has(id)).length+' of 4 witnesses challenged.</p>',btn('lead','Get a lead','red'))
  attempt=[];mode='verdict'
 }
 if(a==='previous')attempt.pop()
 if(a==='answer'){
  attempt.push(i)
  if(attempt.length===theories.length){
   if(!attempt.every((v,k)=>theories[k][2]===v)){
    attempt=[];render()
    return modal('Insufficient proof','<p>At least one finding conflicts with the evidence. The prosecutor sends the report back unsigned.</p>',btn('file','Read exhibits','red'))
   }
   mode='closing'
  }
 }
 if(a==='finish'){s.end=v;mode='end'}
 save();render()
}
document.addEventListener('pointermove',e=>{
 if(mode!=='inspect'||!$('.magnified'))return
 const r=$('.negative').getBoundingClientRect()
 if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)
  $('.print').style.transformOrigin=((e.clientX-r.left)*100/r.width)+'% '+((e.clientY-r.top)*100/r.height)+'%'
})
document.addEventListener('click',e=>{
 if(e.target.closest('.negative')){
  const r=$('.negative').getBoundingClientRect()
  return magnify((e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height)
 }
 const b=e.target.closest('button')
 if(!b)return
 if(!s.mute||b.id==='music')wake()
 action(b.dataset.act)
})
onkeydown=e=>{
 if(mode==='inspect'&&!dialog.open){
  if(e.key==='Escape')return action('close')
  if($('#digits')){
   if(/^\d$/.test(e.key))action('key:'+e.key)
   if(e.key==='Enter'){e.preventDefault();action('unlock')}
   if(e.key==='Backspace')action('erase')
  }
  }
 if(dialog.open||e.repeat)return
 if(e.key==='Escape')action(mode==='talk'?'cast':mode==='title'||mode==='search'||mode==='end'||mode==='brief'?'title':'search')
 if(e.key==='m'){if(s.mute)wake();action('sound')}
}
render()
