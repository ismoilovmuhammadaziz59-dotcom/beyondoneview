const sound=document.querySelector('#sound'),art=document.querySelector('#art')
let playing=false,track='',scene='',audio=new Audio(),fade
audio.loop=true
function label(){
 sound.hidden=!book
 sound.setAttribute('aria-pressed',playing)
 sound.textContent=playing?T('Sound on','Ovoz yoqilgan'):T('Sound off','Ovoz o‘chiq')
}
function music(){
 label()
 if(!book||!playing){audio.pause();return}
 if(track!==book.slug){track=book.slug;audio.src=track+'.mp3'}
 if(!audio.paused)return
 audio.volume=0
 const started=track
 audio.play().then(()=>{
 clearInterval(fade)
 fade=setInterval(()=>{audio.volume=Math.min(.44,audio.volume+.022);if(audio.volume>=.44)clearInterval(fade)},65)
 }).catch(e=>{if(e.name!=='AbortError'&&started===track){playing=false;label();sound.textContent=T('Audio unavailable','Ovoz mavjud emas')}})
}
sound.onclick=()=>{playing=!playing;music()}
function picture(n,person){
 music()
 let k=n===9||n===10?last+3:n>=7?2:n>=2&&n<=6?(n===4?first:person):-1
 let key=book.slug+k
 if(key===scene)return
 scene=key
 const layer=document.createElement('div')
 layer.className='frame'
 if(k<0)layer.style.backgroundImage='url('+book.slug+'.webp)'
 else{
 let img=new Image()
 img.alt=''
 img.src=book.slug+'-scenes.webp'
 img.style.left=-(k%2)*100+'%'
 img.style.top=-Math.floor(k/2)*100+'%'
 layer.append(img)
 }
 art.append(layer)
 const reveal=()=>{if(key!==scene||!layer.isConnected)return
 layer.classList.add('visible')
 setTimeout(()=>{if(art.lastElementChild===layer)while(art.firstElementChild!==layer)art.firstElementChild.remove()},900)}
 if(k<0)reveal();else layer.firstChild.decode().then(reveal).catch(()=>layer.remove())
}
