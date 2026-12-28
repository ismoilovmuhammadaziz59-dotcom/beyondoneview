const main=document.querySelector('main'),foot=document.querySelector('footer'),reset=document.querySelector('#reset')
let path=[],first,initial,last
const treeVoices=['Dilnoza, the engineer','Yusuf, the neighbor']
const treeAccounts=[
[['One straight line',`The old library has three steps. Every Tuesday my brother waits at the bottom in his wheelchair while I go up and exchange his books. He asks me to read him the titles over the phone. Sometimes I hear my own voice coming back through his phone. That’s how close he is.`,
`When I got the job of designing the entrance to our new community center, I drew one straight line from the gate to the bookshelves.`],
['The orange stake',`That line runs through the last mulberry in the courtyard. I tried bending the path. To keep the slope gentle around the roots, we’d have to move the entrance into the space set aside for a classroom.`,
`This afternoon Yusuf pulled my survey stake out of the ground. He moved it three paces to the left. I put it back.`,
`“Come back at four,” he said. My drawings are due at five. I thought he was trying to run out the clock.`]],
[['A place at the table',`I taught arithmetic for thirty-eight years. I still carry chalk, though these days I write on the paving stones under the mulberry. At four the children come through the gate and somebody always has a fraction that refuses to behave.`,
`I signed the petition for the center. Have you ever tried teaching long division in a Tashkent winter? By November everyone’s hands are in their pockets, mine included.`],
['Three paces left',`Dilnoza’s drawing labels the courtyard “vacant.” She came at nine in the morning. Of course it was vacant.`,
`I moved her orange stake to where the chalkboard would hang in the new classroom. I’d seen the second plan. I knew exactly which room the tree would cost us. It was mine.`,
`She put the stake back before I could explain. I asked her to come at four. I wanted her to see who else used the shade.`]]]
const treePlans=['Remove the tree for a straight entrance','Keep the courtyard as it is','Reroute the path and lose a classroom']
const treeEnds=[
['The first Tuesday',`Dilnoza’s brother comes home with a book she would never have picked. He spends dinner describing the cover before he tells her what it’s about.`,
`Yusuf has a blackboard now. On warm afternoons he props the door open. He misses the people who used to stop for a minute on their way home. Nobody wanders into a lesson by accident anymore.`],
['The first snow',`The council sends the plans back. The funding window closes. Under the mulberry, someone has painted a chessboard on the old bench. Yusuf has acquired three new opponents.`,
`In November the chalk washes away. On Tuesday, at the library, Dilnoza’s phone rings. “Start with the shelf on the left,” her brother says.`],
['A room short',`The path curves. Dilnoza’s brother takes his book outside and, by the end of the afternoon, finds himself explaining fractions to a boy he’s never met.`,
`In winter, Yusuf shares the remaining classroom with a sewing group. His lessons move to Thursdays. Two children have music practice that day. Each week he slips their worksheets under their doors.`]]
let book
const memory={}
const language=document.querySelector('#lang'),dialog=document.querySelector('#info'),original=dialog.innerHTML
let uz=false
try{uz=localStorage.getItem('beyondoneview-language')==='uz'}catch{}
function T(en,local){return uz?local:en}
function catalog(){return uz?stories.map((s,i)=>({...s,...uzBooks[i]})):stories}
function translate(){
 document.documentElement.lang=T('en','uz')
 language.textContent=T('O‘zbekcha','English')
 language.lang=T('uz','en')
 document.querySelector('header span').textContent=T('Interactive fiction','Interaktiv hikoyalar')
 document.querySelector('#shelf').textContent=T('← All stories','← Hikoyalar')
 reset.textContent=T('Restart','Boshidan')
 document.querySelector('nav button:last-child').textContent=T('About','Loyiha haqida')
 dialog.innerHTML=T(original,'<small>Loyiha haqida</small><h2>Ikki ovoz, bir tanlov</h2><p>Avval kimni tinglashni tanlang. Qaror qiling, ikkinchi tomonning gapini eshiting, so‘ng yana bir bor tanlang. Har bir hikoyaning uch xil yakuni bor.</p><p>Bu to‘qima hikoyalardagi voqealar Toshkentda kechadi. Brauzeringiz ruxsat bersa, qayerda to‘xtaganingiz shu brauzerda saqlanadi.</p><p>Muhammadaziz Ismoilov tomonidan taqdim etilgan. Butun loyiha davomida, jumladan, dasturlash, rasmlar va fon ovozlarini yaratishda sun’iy intellekt yordamidan foydalanilgan.</p><form method="dialog"><button class="gold">Yopish</button></form>')
}
language.onclick=()=>{
 uz=!uz
 try{localStorage.setItem('beyondoneview-language',T('en','uz'))}catch{}
 translate();route()
}
translate()
function saved(b){
try{return memory[b.slug]||JSON.parse(localStorage.getItem('beyondoneview-story1-'+b.slug))||[]}catch{return []}
}
function home(){
music();scene="";art.replaceChildren()
document.body.className='library';document.title=T('Beyond One View','Bir qarashdan narida')
reset.hidden=true;foot.innerHTML='';document.querySelector('#shelf').hidden=true
main.innerHTML='<section><h1 tabindex="-1">'+T('Beyond <i>One View</i>','Bir qarashdan <i>narida</i>')+'</h1><p>'+T('Would you make the same decision if you heard the other side?','Ikkinchi tomonni ham tinglasangiz, qaroringiz o‘zgararmidi?')+'</p><div class="shelf">'+catalog().map(b=>{
let n=saved(b).length-1
return '<a href="#'+b.slug+'"><img alt="" style="object-position:'+b.x+'% center" src="'+b.slug+'.webp"><div><h2>'+b.title+'</h2><p>'+b.line+'</p><strong>'+(n>=10?T('Revisit ending','Yakunini ko‘rish'):n>0?T('Resume','Davom etish'):T('Read story','O‘qish'))+' <b>→</b></strong></div></a>'
}).join('')+'</div></section>'
main.querySelector('h1').focus({preventScroll:true});scrollTo(0,0)
}
function route(){
book=catalog().find(b=>'#'+b.slug===location.hash)
if(!book)return home()
document.body.className='';document.title=book.title+T(' • Beyond One View',' • Bir qarashdan narida')
document.querySelector('#shelf').hidden=false
document.querySelector('#art').style.backgroundImage='url('+book.slug+'.webp)'
path=saved(book).slice()
if(path.length>1&&path.length<=11){
let p=path.at(-1);({first,initial,last}=p);show(p.n,p.choice,true)
}else{path=[];show(0)}
}
function show(n,choice,back=false){
if(!back)path.push({n,choice,first,initial,last})
if(n===2)first=choice
if(n===5)initial=choice
if(n===9)last=choice
const {voices=treeVoices,plans=treePlans,accounts=treeAccounts,ends=treeEnds}=book
if(path.length){
memory[book.slug]=path.slice()
try{localStorage.setItem('beyondoneview-story1-'+book.slug,JSON.stringify(path))}catch{}
}
const person=n<5?first:1-first
picture(n,person)
let tag,title,body=[],options=[],next
switch(n){
case 0:if(uz){tag='Toshkent, O‘zbekiston';title=book.title.replace(/(\S+)$/,'<i>$1</i>');body=[book.slug==='tree'?'Bir hovli. Ikki inson. Nima qolishini siz hal qilasiz.':book.line];next='Boshlash';break}if(book.slug!=='tree'){tag='Tashkent, Uzbekistan';title=book.title.replace(/(\S+)$/,'<i>$1</i>');body=[book.line];next='Begin story';break}tag='Tashkent, Uzbekistan';title='The Last <i>Tree</i>';body=['One courtyard. Two people. A decision about what gets to stay.'];next='Begin story';break
case 1:if(book.opening){tag=book.opening[0];title=T('Who speaks first?','Avval kimni tinglaysiz?');body=[book.opening[1]];options=voices;break}tag='The courtyard  ·  3:45 pm';title=T('Who speaks first?','Avval kimni tinglaysiz?');body=['A new community center is coming to the neighborhood. A man moves an orange stake. A woman puts it back. You’ll hear from both before the plans are due.'];options=voices;break
case 2:case 3:case 5:case 6:tag=voices[person];[title,...body]=accounts[person][n<5?n-2:n-5];next=n===3?T('Make a first call','Dastlabki qaror'):n===6?(book.meeting?T('Hear them together','Uchrashuv'):'Return at four'):T('Continue','Davom etish');break
case 4:tag=T('First impression','Birinchi taassurot');title=T('What would you do?','Siz nima qilardingiz?');body=[T('You’ve heard one account. You can change your mind after the second.','Bir tomonni tingladingiz. Ikkinchi tomonni eshitgach, fikringizni o‘zgartirishingiz mumkin.')];options=plans;break
case 7:if(book.meeting){[tag,title,...body]=book.meeting;next=T('Review the choices','Variantlarni ko‘rish');break}tag='The courtyard  ·  4:00 pm';title='The missing room';body=['Dilnoza counts eleven children under the tree. Then she notices a man repairing a bicycle, two women shelling peas and a teenager asleep over a book.','“How many people fit in your classroom?” she asks.','“Sixteen,” Yusuf says. “But first they have to think they’re allowed in.”','He takes the chalk from his pocket. Together they draw the curve of the path. It cuts right through his desk.'];next='Review the plans';break
case 8:if(book.deadline){[tag,title,...body]=book.deadline;options=plans;break}tag='The courtyard  ·  4:55 pm';title='Which plan goes in?';body=['The budget is fixed. The council can fund one design today, or return the money and wait for another opportunity.'];options=plans;break
case 9:tag=book.later||'One year later';[title,...body]=ends[last];next=T('See your choices','Qarorlarni solishtirish');break
case 10:tag=T('The other side of the story','Bir qarashdan narida');title=initial===last?T('You held your ground.','Qaroringiz o‘zgarmadi.'):T('You changed your mind.','Fikringiz o‘zgardi.');body=[T('You heard '+voices[first].split(',')[0]+' first.','Avval '+voices[first].split(',')[0]+'ni tingladingiz.'),initial===last?T('Whose loss was hardest to accept, even though your decision stayed the same?','Qaroringiz o‘zgarmagan bo‘lsa ham, kimning yo‘qotishi sizga eng og‘ir botdi?'):T('Which detail made you reconsider?','Qaysi tafsilot sizni qayta o‘ylashga undadi?')];next=T('Read in reverse order','Teskari tartibda o‘qish');break
}
reset.hidden=!n;document.body.classList.toggle('read',!!n)
const summary=n===10?'<aside>'+T('First decision','Dastlabki qaror')+' · '+plans[initial]+'<br>'+T('Final decision','Yakuniy qaror')+' · '+plans[last]+'</aside>':''
main.innerHTML='<section><small>'+tag+'</small><h1 tabindex="-1" class="'+(n?'':'hero')+'">'+title+'</h1>'+summary+body.map(t=>'<p class="'+(n?'':'intro')+'">'+t+'</p>').join('')+(next?'<button class="gold">'+next+' <b>→</b></button>':options.map(t=>'<button class="option">'+t+' <b>→</b></button>').join(''))+'</section>'
main.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(n===10){path=[];show(0);show(1);show(2,1-first)}else show(n+1,i)})
foot.innerHTML=n?'<button id="prev">← &nbsp; '+T('Back','Orqaga')+'</button><progress aria-label="'+T('Story progress','Hikoya davomiyligi')+'" value="'+n+'" max="10"></progress>':'<span>'+T('Interactive fiction &nbsp; / &nbsp; 3 min','Interaktiv hikoya &nbsp; / &nbsp; 3 daqiqa')+'</span>'
if(n)foot.querySelector('button').onclick=()=>{path.pop();let p=path.at(-1);({first,initial,last}=p);show(p.n,p.choice,true)}
main.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
reset.onclick=()=>{path=[];first=initial=last=undefined;memory[book.slug]=[];show(0)}
window.onhashchange=route
route()
