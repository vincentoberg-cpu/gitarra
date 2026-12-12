const chords = {
  G: {name:"G-dur", fingers:["2","1","3"], strings:["3","2","0","0","0","3"], frets:[3,2,0,0,0,3], finger:[2,1,null,null,null,3], notes:"G · B · D · G · B · G", tip:"Ett av gitarrens mest använda ackord. Låt alla sex strängar klinga!"},
  D: {name:"D-dur", fingers:["1","3","2"], strings:["x","x","0","2","3","2"], frets:[null,null,0,2,3,2], finger:[null,null,null,1,3,2], notes:"D · A · D · F♯ · A", tip:"Slå bara på de fyra tunnaste strängarna. Forma en liten triangel med fingrarna."},
  Em: {name:"E-moll", fingers:["2","3"], strings:["0","2","2","0","0","0"], frets:[0,2,2,0,0,0], finger:[null,2,3,null,null,null], notes:"E · B · E · G · B · E", tip:"Två fingrar bredvid varandra på andra bandet – enklare blir det inte!"},
  C: {name:"C-dur", fingers:["1","2","3"], strings:["x","3","2","0","1","0"], frets:[null,3,2,0,1,0], finger:[null,3,2,null,1,null], notes:"C · E · C · G · C", tip:"Håll tummen bakom halsen och böj fingrarna så öppna strängar får plats."},
  Am: {name:"A-moll", fingers:["1","2","3"], strings:["x","0","2","2","1","0"], frets:[null,0,2,2,1,0], finger:[null,null,2,3,1,null], notes:"A · E · A · C · E", tip:"Nästan samma form som E-dur, fast ett strängpar nedåt."}
};
const songs = [
  {title:"Blinka lilla stjärna",artist:"Alice Tegnér · traditionell",level:"Nybörjare",style:"Svenska",chords:["G","D","C"],lines:["| G          | D          |","Blinka lilla stjärna där,","| G          | D          |","hur jag undrar vad du är.","| C          | G          |","Fjärran lockar du min syn,","| C          | G          |","lik en diamant i skyn."]},
  {title:"En sockerbagare",artist:"Alice Tegnér",level:"Nybörjare",style:"Svenska",chords:["G","C","D"],lines:["| G          | C          |","En sockerbagare här bor i staden,","| G          | D          |","han bakar kakor mest hela dagen.","| G          | C          |","Han bakar stora, han bakar små,","| G          | D       G  |","han bakar några med socker på."]},
  {title:"Broder Jakob",artist:"Traditionell",level:"Nybörjare",style:"Pop",chords:["G","D","C"],lines:["| G          | G          |","Broder Jakob, Broder Jakob,","| D          | G          |","sover du, sover du?","| C          | G          |","Hör du inte klockan, hör du inte klockan?","| D          | G          |","Ding ding dong, ding ding dong."]},
  {title:"Räven raskar över isen",artist:"Traditionell",level:"Nybörjare",style:"Svenska",chords:["G","C","D"],lines:["| G          | C          |","Räven raskar över isen,","| D          | G          |","räven raskar över isen.","| G          | C          |","Får vi lov, får vi lov","| D          | G          |","att sjunga flickornas visa?"]},
  {title:"Ro, ro, ro din båt",artist:"Traditionell",level:"Nybörjare",style:"Pop",chords:["G","C","D"],lines:["| G          | G          |","Ro, ro, ro din båt,","| C          | G          |","sakta nerför ån.","| G          | D          |","Glatt det går, glatt det går,","| G          | G          |","livet är en dröm."]}
];
const saved = JSON.parse(localStorage.getItem("gitarra-progress") || "{}");
const state = {xp:saved.xp ?? 120, streak:saved.streak ?? 1, lessonDone:saved.lessonDone ?? false, lastPractice:saved.lastPractice ?? new Date().toDateString(), completedChords:saved.completedChords ?? []};
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
function save(){localStorage.setItem("gitarra-progress",JSON.stringify(state))}
function toast(text){const t=$("#toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function renderStats(){ $("#xp-total").textContent=state.xp;$("#profile-xp").textContent=state.xp;$("#streak-count").textContent=state.streak;$("#streak-stat").textContent=state.streak;$("#profile-streak").textContent=state.streak;$("#achievement-count").innerHTML=`${state.lessonDone?2:1} <small>/ 12</small>`;$("#lesson-achievement").classList.toggle("hidden",!state.lessonDone);$("#level-number").textContent=1+Math.floor(state.xp/500);$("#level-name").textContent=state.xp>=500?"Gitarrist":"Nybörjare";if(state.lessonDone){const nodes=$$(".path-node");nodes[1].classList.remove("current");nodes[1].classList.add("done");nodes[1].querySelector(".node-icon").textContent="✓";nodes[2].classList.add("current");$(".path-progress span").style.width="50%";$(".progress-label").textContent="2 AV 8 KLARA";$(".lesson-progress span").textContent="LEKTION 2 AV 4";$(".lesson-progress b").textContent="50%";$(".lesson-progress .progress-track span").style.width="50%";$("#complete-lesson").innerHTML="Lektion klar <span>✓</span>";$(".path-badge").textContent="BRA JOBBAT";$(".path-caption>span:nth-child(2)").innerHTML="Byt ackord <b>·</b> 7 min";}}
function recordPractice(){const today=new Date().toDateString(),yesterday=new Date(Date.now()-86400000).toDateString();if(state.lastPractice!==today){state.streak=state.lastPractice===yesterday?state.streak+1:1;state.lastPractice=today;}}
function showView(id){$$(".view").forEach(v=>v.classList.toggle("active",v.id===id));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===id));window.scrollTo({top:0,behavior:"smooth"});if(id==="learn-view")renderChord("G")}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("#profile-button").addEventListener("click",()=>showView("profile-view"));

function chordDiagram(key){
  const c=chords[key], x0=28, y0=37, gapX=23, gapY=23, width=5*gapX, lines=[];
  for(let f=0;f<5;f++)lines.push(`<line x1="${x0}" y1="${y0+f*gapY}" x2="${x0+width}" y2="${y0+f*gapY}" stroke="${f===0?"#9aa18e":"#4d5447"}" stroke-width="${f===0?2.5:1}"/>`);
  for(let s=0;s<6;s++)lines.push(`<line x1="${x0+s*gapX}" y1="${y0}" x2="${x0+s*gapX}" y2="${y0+4*gapY}" stroke="#62695b" stroke-width="1"/>`);
  let marks="";
  for(let s=0;s<6;s++){const mark=c.strings[s],x=x0+s*gapX;if(mark==="x"||mark==="0")marks+=`<text x="${x}" y="23" text-anchor="middle" fill="${mark==="0"?"#c6fa54":"#898f82"}" font-size="12" font-family="sans-serif">${mark}</text>`;if(c.frets[s]){const cy=y0+(c.frets[s]-.5)*gapY;marks+=`<circle cx="${x}" cy="${cy}" r="7" fill="#c6fa54"/><text x="${x}" y="${cy+3}" text-anchor="middle" fill="#17200d" font-size="8" font-weight="bold" font-family="sans-serif">${c.finger[s]}</text>`}}
  return `<svg class="chord-svg" viewBox="0 0 180 165" role="img" aria-label="${c.name} ackorddiagram">${marks}${lines.join("")}<text x="90" y="156" text-anchor="middle" fill="#818879" font-size="9" font-family="sans-serif">BAND 1–4 · STRÄNGARNA UPP</text></svg>`;
}
function renderChord(key){
  const c=chords[key];$("#chord-detail").innerHTML=`<div class="chord-info"><span class="eyebrow">ACKORD · ${key}</span><h2>${c.name}</h2><p>${c.tip}</p><div class="chord-fingers">${c.fingers.map((f,i)=>`<span class="finger-bubble" title="Finger ${i+1}">${f}</span>`).join("")}</div><p style="font-size:9px;margin-top:10px">TONER &nbsp; ${c.notes}</p></div><div class="diagram-wrap">${chordDiagram(key)}</div>`;
  $$(".chord-choice").forEach(b=>b.classList.toggle("active",b.dataset.chord===key));
}
$("#chord-selector").innerHTML=Object.keys(chords).map((key,i)=>`<button class="chord-choice ${i===0?"active":""}" data-chord="${key}"><b>${key}</b><small>${chords[key].name}</small></button>`).join("");
$("#chord-selector").addEventListener("click",e=>{const b=e.target.closest("[data-chord]");if(b)renderChord(b.dataset.chord)});
renderChord("G");
$("#complete-lesson").addEventListener("click",()=>{recordPractice();if(!state.lessonDone){state.lessonDone=true;state.xp+=20;state.completedChords=["G","D","Em"];save();renderStats();toast("Lektion klar! +20 XP 🎉")}else{save();renderStats();toast("Bra övning! Din svit är uppdaterad.")}});

function renderSongs(filter="",style="Alla"){
  const list=songs.filter(s=>(`${s.title} ${s.artist}`.toLowerCase().includes(filter.toLowerCase()))&&(style==="Alla"||style==="Nybörjare"&&s.level===style||s.style===style));
  $("#song-list").innerHTML=list.length?list.map((s,i)=>`<button class="song-card" data-song="${songs.indexOf(s)}"><span class="song-cover">${s.title.split(" ").map(w=>w[0]).slice(0,2).join("")}</span><span class="song-meta"><b>${s.title}</b><small>${s.artist} · ${s.level}</small></span><span class="song-chords">${s.chords.join(" · ")}</span><span>→</span></button>`).join(""):`<p class="muted" style="font-size:12px">Inga låtar hittades. Prova ett annat sökord.</p>`;
}
renderSongs();
$("#song-search").addEventListener("input",e=>renderSongs(e.target.value,$(".filter-chip.selected").textContent));
$$(".filter-chip").forEach(b=>b.addEventListener("click",()=>{$$(".filter-chip").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");renderSongs($("#song-search").value,b.textContent)}));
$("#song-list").addEventListener("click",e=>{const b=e.target.closest("[data-song]");if(!b)return;const song=songs[Number(b.dataset.song)];$("#song-sheet").classList.remove("hidden");$("#song-sheet").innerHTML=`<button class="close-sheet" aria-label="Stäng låt">×</button><h2>${song.title}</h2><p class="sheet-meta">${song.artist} · Ackord: <span style="color:var(--lime)">${song.chords.join(" · ")}</span></p><div class="song-lines">${song.lines.filter((_,i)=>i%2===0).map((line,i)=>`<div class="chord-above">${line.split("|").map(x=>x.trim()).filter(Boolean).join("     ")}</div><div>${song.lines[i*2+1]||""}</div>`).join("")}</div>`;$("#song-sheet").scrollIntoView({behavior:"smooth",block:"center"})});
$("#song-sheet").addEventListener("click",e=>{if(e.target.closest(".close-sheet"))$("#song-sheet").classList.add("hidden")});

let audioContext=null,mediaStream=null,rafId=null;
function autoCorrelate(buffer,sampleRate){
  let size=buffer.length,rms=0;for(let i=0;i<size;i++){const v=buffer[i];rms+=v*v}rms=Math.sqrt(rms/size);if(rms<.009)return -1;
  let best=-1,bestCorr=0,correlation=0;const min=Math.floor(sampleRate/1000),max=Math.min(Math.floor(sampleRate/65),size/2);
  for(let offset=min;offset<max;offset++){correlation=0;for(let i=0;i<max;i++)correlation+=Math.abs(buffer[i]-buffer[i+offset]);correlation=1-correlation/max;if(correlation>bestCorr&&correlation>.85){bestCorr=correlation;best=offset}}
  return best>0?sampleRate/best:-1;
}
function noteFromFrequency(freq){const notes=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],midi=Math.round(69+12*Math.log2(freq/440)),note=notes[(midi%12+12)%12],octave=Math.floor(midi/12)-1,ideal=440*Math.pow(2,(midi-69)/12),cents=Math.round(1200*Math.log2(freq/ideal));return {name:`${note}${octave}`,note,cents}}
function stopMic(){if(rafId)cancelAnimationFrame(rafId);if(mediaStream)mediaStream.getTracks().forEach(t=>t.stop());if(audioContext)audioContext.close();rafId=null;mediaStream=null;audioContext=null;$("#mic-button").innerHTML='<span class="mic-symbol">◖</span> Starta mikrofontest';$("#tuner-status").textContent="Redo att lyssna";$("#tuner-needle").style.transform="rotate(0deg)"}
$("#mic-button").addEventListener("click",async()=>{
  if(mediaStream){stopMic();return}
  if(!navigator.mediaDevices?.getUserMedia){$("#tuner-status").textContent="Mikrofon stöds inte i denna webbläsare";toast("Öppna appen via HTTPS för mikrofonåtkomst");return}
  try{mediaStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});audioContext=new (window.AudioContext||window.webkitAudioContext)();const source=audioContext.createMediaStreamSource(mediaStream),analyser=audioContext.createAnalyser();analyser.fftSize=4096;source.connect(analyser);const data=new Float32Array(analyser.fftSize);$("#mic-button").innerHTML="■ &nbsp; Stoppa lyssning";$("#tuner-status").textContent="Spela en öppen sträng";
    const listen=()=>{analyser.getFloatTimeDomainData(data);const freq=autoCorrelate(data,audioContext.sampleRate);if(freq>0){const n=noteFromFrequency(freq);$("#tuner-note").textContent=n.name;$("#tuner-status").textContent=Math.abs(n.cents)<5?"Stämd! ✓":`${n.cents>0?"+":""}${n.cents} cent ${n.cents>0?"för hög":"för låg"}`;$("#tuner-note").style.color=Math.abs(n.cents)<5?"var(--lime)":"#f5a452";$("#tuner-needle").style.transform=`rotate(${Math.max(-38,Math.min(38,n.cents*.65))}deg)`}rafId=requestAnimationFrame(listen)};listen();
  }catch(err){mediaStream=null;$("#tuner-status").textContent=err.name==="NotAllowedError"?"Mikrofonåtkomst nekades":"Kunde inte starta mikrofonen";toast(err.name==="NotAllowedError"?"Tillåt mikrofonåtkomst i webbläsaren":"Mikrofonfel – försök igen")}
});
let bpm=80,metronomeTimer=null,beat=0,metronomeAudio=null;
function setBpm(value){bpm=Math.max(40,Math.min(200,Number(value)));$("#bpm-value").textContent=bpm;$("#bpm-slider").value=bpm}
$("#bpm-slider").addEventListener("input",e=>setBpm(e.target.value));$("#bpm-down").addEventListener("click",()=>setBpm(bpm-1));$("#bpm-up").addEventListener("click",()=>setBpm(bpm+1));
function tick(){if(!metronomeAudio)metronomeAudio=new(window.AudioContext||window.webkitAudioContext)();const osc=metronomeAudio.createOscillator(),gain=metronomeAudio.createGain();osc.frequency.value=beat===0?1000:700;gain.gain.setValueAtTime(.35,metronomeAudio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,metronomeAudio.currentTime+.06);osc.connect(gain);gain.connect(metronomeAudio.destination);osc.start();osc.stop(metronomeAudio.currentTime+.06);$$(".beat-lights i").forEach((el,i)=>el.classList.toggle("active",i===beat));beat=(beat+1)%4}
$("#metronome-button").addEventListener("click",()=>{if(metronomeTimer){clearInterval(metronomeTimer);metronomeTimer=null;$$(".beat-lights i").forEach(e=>e.classList.remove("active"));$("#metronome-button").innerHTML="▶ &nbsp; Starta metronom"}else{beat=0;tick();metronomeTimer=setInterval(tick,60000/bpm);$("#metronome-button").innerHTML="■ &nbsp; Stoppa metronom"}});
$("#reset-progress").addEventListener("click",()=>{if(confirm("Vill du verkligen återställa all sparad progress?")){localStorage.removeItem("gitarra-progress");location.reload()}});
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
$("#welcome-title").parentElement.querySelector(".eyebrow").innerHTML=`${new Intl.DateTimeFormat("sv-SE",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase()} <span class="live-dot"></span>`;
renderStats();
