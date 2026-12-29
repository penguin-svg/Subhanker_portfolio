const $=s=>document.querySelector(s)
const intro=$('#intro'), audio=$('audio'), menu=$('#menu'), project=$('#project'), input=$('input')
const links=[['work','Work'],['about','About'],['path','Education'],['achievements','Achievements'],['faq','Before you ask'],['hire','Hire me']]
document.querySelectorAll('nav').forEach(n=>n.innerHTML=links.map(([id,label],i)=>'<a href="#'+id+'">0'+(i+1)+'　'+label.toUpperCase()+'</a>').join(''))
$('#hamburger').onclick=()=>menu.showModal()
menu.onclick=e=>{if(e.target.closest('a,button'))menu.close()}
$('#project .close').onclick=()=>project.close()
const projects=[
['Axion AI','Anomaly detection','Python / Isolation Forest / PCA','I used the NSL-KDD dataset to test whether an Isolation Forest could flag unusual traffic. I reduced the feature set with PCA and built a Streamlit dashboard to inspect individual anomalies and compare detection metrics.','Axion-ai'],
['Land use','Computer vision','PyTorch / ResNet18 / Grad-CAM','I compared a custom CNN with a pretrained ResNet18 on over 27,000 Sentinel-2 images across ten land-use classes. Grad-CAM heatmaps show which regions influenced each prediction. A Streamlit app lets users run inference on new images.',''],
['DPI Engine','Network systems','C++17 / libpcap / TCP/IP','I built an offline packet inspector that tracks traffic in both directions and reads TLS server names and HTTP host headers. It applies rules by application, domain or IP address and writes a filtered capture. I implemented single-threaded and multithreaded versions.','DPI'],
['Portfolio AI','Question answering','Python / FastAPI / AI','I built an interactive way to explore my background. Visitors can ask questions about my experience, skills and projects in a chat interface. The application also includes a résumé analyzer.','PortFolio_AI']]
projects.forEach(([title,label,stack,desc,repo],i)=>{
 const tile=document.createElement('button')
 tile.className='tile'
 tile.innerHTML='<small>0'+(i+1)+' / '+label+'</small>'+title+'<span>↗</span>'
 tile.onclick=()=>{
 $('#project div').innerHTML='<small>'+stack+'</small><h2 id="pt">'+title+'</h2><p>'+desc+'</p>'+(repo?'<a href="https://github.com/penguin-svg/'+repo+'">VIEW SOURCE ↗</a>':'<a href="mailto:subhanker264@gmail.com?subject=Land%20use%20classifier">ASK ABOUT THIS PROJECT ↗</a>')+(i===3?'　<a href="https://portfolio-ai-p0jg.onrender.com/">TRY IT ↗</a>':'')
 project.setAttribute('aria-labelledby','pt')
 project.showModal()
 }
 $('#projects').append(tile)
})
input.oninput=()=>input.style.width=Math.max(10.2,input.value.length+1)+'ch'
$('#greet').onsubmit=e=>{e.preventDefault();input.blur()}
input.onblur=()=>{input.value=input.value.trim();input.oninput()}
let timers=[]
function play(){
 intro.showModal()
 const t=intro.querySelector('strong')
 t.textContent='LOOK CLOSER.'
 timers=[setTimeout(()=>t.textContent='FIND THE SIGNAL.',2240),setTimeout(()=>t.textContent='BUILD IT.',4620),setTimeout(()=>intro.close(),7000)]
}
$('#replay').onclick=play
$('#skip').onclick=()=>intro.close()
intro.onclose=()=>{timers.forEach(clearTimeout);audio.pause();audio.currentTime=0;$('#sound').textContent='SOUND OFF ◖×'}
$('#sound').onclick=async e=>{
 if(audio.paused){await audio.play();e.target.textContent='SOUND ON ◖))'}
 else{audio.pause();e.target.textContent='SOUND OFF ◖×'}
}
if(!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
const reveal=new IntersectionObserver(items=>items.forEach(item=>{
 if(item.isIntersecting){item.target.classList.add('appear');reveal.unobserve(item.target)}
}))
document.querySelectorAll('article,.tile,details,section h2,li').forEach(el=>reveal.observe(el))
