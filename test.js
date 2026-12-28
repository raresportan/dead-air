function test(){
 const check=v=>{if(!v)throw Error(mode+' / '+dialog.innerText)}
 const click=id=>{
  let b=(dialog.open?dialog:$('#view')).querySelector('[data-act="'+id+'"]')
  if(!b)throw Error(mode+' missing '+id)
  b.click()
 }
 click('start');click('search');click('verdict');click('close')
 for(let j=0;j<4;j++){
  click('room:'+j)
  for(let [id] of spots[j]){
   click('find:'+id)
   check(mode==='inspect'&&!dialog.open&&detail===id&&$('.print'))
   click('zoom');check($('.magnified'));click('zoom')
   if(id==='safe'){
    click('unlock')
    for(let d of '0614')click('key:'+d)
    click('unlock')
   }
   click('close')
  }
 }
 click('audio');click('play:1');check(playing.length===10);check($('.w3').getBoundingClientRect().bottom<$('footer').getBoundingClientRect().top);click('compare:1');click('close');click('compare:2');click('close')
 for(let j=0;j<4;j++){
  click('cast');click('person:'+j);click('ask:1');click('ask:2');click('challenge')
  click('show:time');click('challenge');click('show:'+rebuttals[j][0]);click('close')
  check(line===3)
 }
 check(s.e.length===18)
 const collected=s.e.slice()
 click('file')
 for(const id of [...s.e].reverse()){
  click('read:'+id)
  const bounds=q=>$(q).getBoundingClientRect()
  const top=bounds('header').bottom,bottom=bounds('footer').top
  for(const q of ['.index','.sheet','.index .active']){
   const box=bounds(q)
   if(box.top<top-1||box.bottom>bottom+1||$('main').scrollTop)
    throw Error(id+' '+q+' bottom '+box.bottom+' footer '+bottom+' main scroll '+$('main').scrollTop)
  }
 }
 for(let id of s.e.filter(id=>exhibits[id])){
  click('read:'+id);click('view');check(detail===id);click('close');check(mode==='file')
 }
 s=JSON.parse(JSON.stringify(s))
 click('verdict')
 for(let j=0;j<5;j++)click('answer:0')
 click('close')
 for(let end of ['quiet','print']){
  if(mode==='end'){click('review');click('verdict')}
  for(let q of theories)click('answer:'+q[2])
  check(mode==='closing')
  click('finish:'+end);check(s.end===end)
 }
 click('title');click('restart');click('reset');click('search');click('room:1');click('find:desk')
 s.e=collected.filter(id=>id!=='frank').concat('frank')
 click('close');click('file');click('read:frank')
 check($('main').scrollTop===0&&$('.index').scrollTop>0)
 return '18 exhibits, 4 confrontations, wrong accusation and both endings passed'
}
