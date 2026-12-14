(()=>{
"use strict";
// Change these values to customize the motion design.
const CONFIG={brand:"PEFARTDESIGN",headline:"BUILT FOR",secondLine:"YOUR MOMENT.",descriptor:"MODERN STYLE / EVERYDAY CONFIDENCE",accent:"#c9ff3d",duration:12,fps:30};
const c=document.querySelector("#c"),x=c.getContext("2d"),status=document.querySelector("#status"),btn=document.querySelector("#export");
let duration=12,paused=false,recording=false,start=performance.now();
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>(v=clamp(v),v*v*(3-2*v)),s=(t,a,b)=>ease((t-a)/(b-a)),mix=(a,b,v)=>a+(b-a)*v;
function text(str,px,py,size,alpha,color="#f4f1e9",spacing=1,align="left"){x.save();x.globalAlpha=clamp(alpha);x.fillStyle=color;x.font=`800 ${size}px Arial`;x.textAlign=align;x.textBaseline="middle";if(spacing===0)x.fillText(str,px,py);else{let chars=[...str],w=chars.reduce((n,ch)=>n+x.measureText(ch).width+spacing,0),p=align==="center"?px-w/2:align==="right"?px-w:px;for(const ch of chars){x.fillText(ch,p,py);p+=x.measureText(ch).width+spacing}}x.restore()}
function frame(t){let w=1280,h=720;x.fillStyle="#090b10";x.fillRect(0,0,w,h);
let shift=(t*65)%480;for(let i=0;i<5;i++){let xx=i*320-shift,g=x.createLinearGradient(xx,0,xx+240,h);g.addColorStop(0,"#090b10");g.addColorStop(.5,"rgba(201,255,61,.09)");g.addColorStop(1,"#090b10");x.fillStyle=g;x.fillRect(xx,0,240,h)}
x.strokeStyle="rgba(255,255,255,.05)";for(let y=80;y<h;y+=80){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
const reveal=s(t,.6,1.8);x.save();x.translate(865,360);x.rotate(Math.sin(t*.7)*.03);x.globalAlpha=reveal;x.scale(.9+reveal*.1,.9+reveal*.1);
let g=x.createLinearGradient(-190,-210,190,220);g.addColorStop(0,"#f0eee7");g.addColorStop(.5,"#8d9699");g.addColorStop(1,"#343c45");x.fillStyle=g;x.beginPath();x.moveTo(-120,-185);x.lineTo(-205,-120);x.lineTo(-155,-25);x.lineTo(-112,-48);x.lineTo(-120,205);x.lineTo(120,205);x.lineTo(112,-48);x.lineTo(155,-25);x.lineTo(205,-120);x.lineTo(120,-185);x.lineTo(60,-210);x.quadraticCurveTo(0,-150,-60,-210);x.closePath();x.fill();x.strokeStyle="rgba(255,255,255,.5)";x.lineWidth=3;x.stroke();x.restore();
let intro=s(t,.2,1.1)*(1-s(t,3.7,4.5)),slide=(1-ease((t-.2)/.9))*85;text("STYLE / MOTION / IDENTITY",84,94,16,.9,CONFIG.accent,4);
text(CONFIG.headline,88+slide,290,76,intro,"#f4f1e9",1);text(CONFIG.secondLine,88+slide,380,76,intro,CONFIG.accent,1);text(CONFIG.descriptor,92,455,17,s(t,1,1.8)*(1-s(t,3.8,4.4)),"#b7c0cb",3);
let tag=s(t,4,4.7)*(1-s(t,7.2,7.8)),tx=mix(-300,92,s(t,4,4.7));x.save();x.globalAlpha=tag;x.fillStyle=CONFIG.accent;x.fillRect(tx,555,340,54);x.fillStyle="#10130a";x.font="bold 18px Arial";x.fillText("THE NEW EVERYDAY",tx+20,588);x.restore();
let call=s(t,5.2,6)*(1-s(t,8,8.7));x.save();x.globalAlpha=call;x.strokeStyle=CONFIG.accent;x.lineWidth=2;x.beginPath();x.moveTo(1030,245);x.lineTo(1160,185);x.lineTo(1200,185);x.stroke();x.restore();text("FORM MEETS FUNCTION",1190,155,14,call,"#f4f1e9",2,"right");
let end=s(t,duration-2,duration-1);if(end){x.fillStyle=`rgba(5,7,10,${.9*end})`;x.fillRect(0,0,w,h);text(CONFIG.brand,640,340,54,end,CONFIG.accent,5,"center");text("CREATIVE VISUALS. BUILT TO MOVE.",640,415,17,end,"#f4f1e9",3,"center");text("FOLLOW FOR MORE",640,500,14,end,"#aeb8c4",4,"center")}
}
function loop(now){if(!paused&&!recording){let t=(now-start)/1000;frame(Math.min(t,duration));if(t>=duration){paused=true;status.textContent="Preview complete"}}requestAnimationFrame(loop)}
function replay(){paused=false;start=performance.now();frame(0);status.textContent="Playing preview"}
document.querySelector("#replay").onclick=replay;
document.querySelector("#duration").oninput=e=>{duration=+e.target.value;document.querySelector("#dur").textContent=duration+"s";paused=true;frame(0);status.textContent="Duration updated"};
async function exportVideo(){if(recording)return;let stream=c.captureStream(CONFIG.fps),mime=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm",rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:8000000}),chunks=[];recording=true;paused=true;btn.disabled=true;document.querySelector("#replay").disabled=true;status.textContent="Rendering…";rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=()=>{let blob=new Blob(chunks,{type:"video/webm"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="pefartdesign-motion-ad.webm";a.click();URL.revokeObjectURL(url);stream.getTracks().forEach(t=>t.stop());recording=false;btn.disabled=false;document.querySelector("#replay").disabled=false;status.textContent="WebM video downloaded";frame(duration)};rec.start();let i=0,step=1000/CONFIG.fps;function draw(){let t=Math.min(i/CONFIG.fps,duration);frame(t);status.textContent=`Rendering ${Math.round(100*t/duration)}%`;i++;if(t>=duration)setTimeout(()=>rec.stop(),step*2);else setTimeout(draw,step)}draw()}
btn.onclick=exportVideo;frame(0);requestAnimationFrame(loop);
})();