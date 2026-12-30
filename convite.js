'use strict';
const cfg=window.convite, $=id=>document.getElementById(id);
const inicio=new Date(cfg.data);
const data=op=>inicio.toLocaleString('pt-BR',{timeZone:cfg.fuso,...op});
document.title=cfg.nome+' • 15 anos';
if(cfg.fundo)document.documentElement.style.setProperty('--fundo','url('+JSON.stringify(cfg.fundo)+')');
document.querySelectorAll('[data-nome]').forEach(el=>el.textContent=cfg.nome);
for(const id of ['frase','local','endereco','traje','orientacao','marca']) $(id).textContent=cfg[id];
$('data').textContent=data({day:'2-digit',month:'2-digit',year:'numeric'}).replaceAll('/',' . ');
$('dia').textContent=data({weekday:'long'});
$('quando').textContent=data({day:'numeric',month:'long',year:'numeric'});
$('hora').textContent='às '+data({hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).replace(':','h');
$('prazo').textContent='Até '+cfg.prazo;
$('mapa').href=cfg.mapa||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(cfg.local+', '+cfg.endereco);
if(cfg.foto){
  $('foto').alt=cfg.nome;
  $('foto').onload=()=>$('foto').parentElement.hidden=false;
  $('foto').src=cfg.foto;
}
for(const item of cfg.presentes){
  const li=document.createElement('li');li.textContent=item;$('presentes').append(li);
}
if(!cfg.presentes.length)$('presentes').closest('details').hidden=true;
const fim=new Date(+inicio+cfg.duracaoHoras*3600000);
function tempo(){
  const s=Math.floor((inicio-Date.now())/1000);
  if(s<=0){$('contador').textContent=Date.now()<fim?'A festa começou!':'Obrigada por fazer parte dessa história!';return}
  const valores=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];
  $('contador').innerHTML=valores.map((n,i)=>'<span><b>'+String(n).padStart(2,'0')+'</b>'+['Dias','Horas','Min','Seg'][i]+'</span>').join('');
}
tempo();setInterval(tempo,1000);
$('salvar').onclick=()=>{
  const utc=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const esc=s=>s.replaceAll('\\','\\\\').replace(/([,;])/g,'\\$1').replace(/\r?\n/g,'\\n');
  const linhas=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dabi Visual//XV//PT','BEGIN:VEVENT',
    'UID:'+utc(inicio)+'-'+encodeURIComponent(cfg.nome)+'@dabi.local','DTSTAMP:'+utc(new Date()),
    'DTSTART:'+utc(inicio),'DTEND:'+utc(fim),'SUMMARY:15 anos de '+esc(cfg.nome),
    'LOCATION:'+esc(cfg.local+' - '+cfg.endereco),'END:VEVENT','END:VCALENDAR',''];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([linhas.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
  a.download='15-anos.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
const fone=cfg.whatsapp.replace(/\D/g,'');
const ativo=/^[1-9]\d{9,14}$/.test(fone);
$('aviso').textContent=ativo?'A conversa será aberta no WhatsApp. Envie a mensagem para concluir.':'Modelo de demonstração. Use dados fictícios. Nenhuma resposta será enviada ou gravada.';
if(ativo)$('enviar').textContent='Continuar no WhatsApp';
const form=document.querySelector('form');
form.oninput=()=>$('resultado').hidden=true;
form.onsubmit=e=>{
  e.preventDefault();
  const mensagem=['15 anos de '+cfg.nome,'Nome: '+$('nome').value.trim(),
    form.elements.resposta.value==='sim'?'Vou sim!':'Não poderei ir.',$('recado').value.trim()].filter(Boolean).join('\n');
  if(ativo){window.location.href='https://wa.me/'+fone+'?text='+encodeURIComponent(mensagem);return}
  $('resultado').textContent='Prévia da mensagem\n\n'+mensagem+'\n\nDemonstração • nada foi enviado.';
  $('resultado').hidden=false;$('resultado').scrollIntoView({block:'nearest'});
};
const capa=$('capa'),main=document.querySelector('main'),som=$('som');
if(cfg.musica)som.src=cfg.musica;
async function tocar(){
  try{await som.play();$('audio').textContent='Pausar som'}
  catch{$('audio').textContent='Som indisponível'}
}
$('audio').onclick=()=>{if(som.paused)tocar();else{som.pause();$('audio').textContent='Ativar som'}};
function fechar(){
  history.replaceState(null,"",location.href.split("#")[0]);window.scrollTo(0,0);main.inert=true;document.body.classList.add('fechado');
  capa.classList.remove('abre');capa.hidden=false;$('abrir').disabled=false;
  $('audio').hidden=true;som.pause();$('abrir').focus({preventScroll:true});
}
$('abrir').onclick=()=>{
  $('abrir').disabled=true;capa.classList.add('abre');
  if(cfg.musica)tocar();
  setTimeout(()=>{
    capa.hidden=true;main.inert=false;document.body.classList.remove('fechado');
    main.focus({preventScroll:true});$('audio').hidden=!cfg.musica;
  },matchMedia('(prefers-reduced-motion: reduce)').matches?0:2950);
};
$('rever').onclick=fechar;
if(!location.hash)fechar();
else if(cfg.musica) $("audio").hidden=false;
