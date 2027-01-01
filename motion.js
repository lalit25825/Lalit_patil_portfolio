'use strict';
(()=>{
  const {sin,cos,PI,abs,max,min}=Math, tau=PI*2;
  const scenes=new Map();
  let px=0,py=0,raf=0,last=-100;
  const colors=['#63738e','#91a4c4','#c0d1ed','#fff','#ff4726','#ff9671'];
  function geometry(form){
    const points=[];
    const add=(x,y,z,c=0,r=1)=>points.push({x,y,z,c,r});
    if(form==='knot'){
      // A tube following a trefoil curve, sampled along its moving normal.
      for(let i=0;i<300;i++){
        const a=tau*i/300,x=sin(a)+2*sin(2*a),y=cos(a)-2*cos(2*a),z=-sin(3*a);
        const u=cos(a)+4*cos(2*a),v=-sin(a)+4*sin(2*a),l=Math.hypot(u,v);
        for(let j=0;j<36;j++){
          const b=tau*j/36;
          add((x+.68*cos(b)*v/l)/3.6,(y-.68*cos(b)*u/l)/3.6,(z+.68*sin(b))/3.6,j===4?4:0,.8+.45*cos(b));
        }
      }
    }else if(form==='iris'){
      for(let i=0;i<580;i++){
        const a=i*tau/580, length=.58+.18*sin(31*a)*sin(17*a)+Math.random()*.16;
        for(let j=0;j<28;j++){
          const f=j/28,b=a+.14*sin(f*4+a*6)+.1*f,r=.26+f*length;
          add(cos(b)*r,sin(b)*r,.36*(1-r*r),j<2||i%43===0?4:0,1.35-f*.6);
        }
      }
    }else if(form==='chip'){
      for(let k=-2;k<=2;k++)for(let i=0;i<51;i++)for(let j=0;j<51;j++){
        const edge=i===0||j===0||i===50||j===50;
        const trace=abs(k)===2&&((i%8===1&&j<24&&j>7)||(j%8===1&&i>25&&i<44));
        if(!edge&&k!==0&&i%5&&j%5&&!trace)continue;
        add((i-25)/34,k*.26,(j-25)/34,trace||k===0&&(edge||i%10===0||j%10===0)?4:0,edge||trace?1.65:1.05);
      }
    }else{
      for(let i=0;i<175;i++)for(let j=0;j<38;j++)add(i/86-1,j/38,0,j===12?4:0);
    }
    return points;
  }
  function render(scene,time){
    const {canvas,ctx,form,points,stars}=scene;
    const rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height;
    if(!w||!h)return;
    const d=min(devicePixelRatio,1.6);
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
    }
    const t=time*.001,progress=reduced?0:(rect.top+h/2-innerHeight*.5)/innerHeight;
    const burst=max(0,abs(progress)-.23)*1.9;
    const wave=form==='wave',chip=form==='chip',iris=form==='iris',knot=form==='knot';
    scene.x+=(px-scene.x)*.065;scene.y+=(py-scene.y)*.065;
    const mx=scene.x,my=scene.y,mobile=w<740&&!knot;
    const cx=w*(knot||mobile?.5:.704),cy=h*(mobile?.308:.49);
    const size=min(w*(knot?.43:mobile?.438:.244),h*(mobile?.29:.45));
    ctx.clearRect(0,0,w,h);
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,size*1.32);
    glow.addColorStop(0,iris?'#e631181a':'#799bcd19');glow.addColorStop(1,'#0000');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#e0eaff';
    for(const [x,y,r] of stars){
      ctx.globalAlpha=.4+.28*sin(t+x*56);
      ctx.fillRect(x*w+sin(y*90+t*.35)*10+mx*r*7,y*h+progress*r*65+cos(t*.3+x*47)*9,r,r);
    }
    const yaw=(iris?.26*sin(t*.7):.7+t*(chip?.24:.34))+mx*.37+progress*1.5;
    const pitch=(chip?-.48:.14)+my*.32+.12*sin(t*.63);
    const ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch),spin=iris?t*.18:0;
    const cs=cos(spin),ss=sin(spin),layers=colors.map(()=>[]);
    for(let i=0;i<points.length;i++){
      const p=points[i];
      let x=p.x*cs-p.y*ss,y=p.y*cs+p.x*ss,z=p.z;
      if(chip)y*=1.1+.26*sin(t*1.5)+burst;
      if(wave){
        x=p.x*w*.54+w*.5;
        y=h*(.75+p.y*.28+.087*sin(p.x*5+t*.65+p.y*3)+.036*cos(p.x*7-t));
      }else{
        const a=x*ca-z*sa,b=z*ca+x*sa;
        z=b*cb+y*sb;
        const scale=size/(1-z*.21);
        x=cx+a*scale+burst*size*sin(i*63.25);
        y=cy+(y*cb-b*sb)*scale+burst*size*cos(i*12.7);
      }
      const light=sin(i*.018-t*2)*.22+z+.14*sin(t*2+i);
      const shade=p.c?4+(light>.4):light<-.25?0:light<.08?1:light<.36?2:3;
      layers[shade].push(x,y,p.r*min(1.65,max(.8,size/220))*(1+z*.48));
    }
    layers.forEach((layer,k)=>{
      ctx.fillStyle=colors[k];ctx.globalAlpha=(wave?.42:1)*min(1,.36+k*.21)*max(.08,1-burst*.78);
      for(let i=0;i<layer.length;i+=3)ctx.fillRect(layer[i],layer[i+1],layer[i+2],layer[i+2]);
    });
    ctx.globalAlpha=1;
    const title=canvas.nextElementSibling;
    if(!wave&&title)title.style.transform='translateY('+progress*65+'px)';
  }
  function frame(time){
    raf=0;
    if(time-last>=30){
      for(const scene of scenes.values())if(scene.visible)render(scene,time);
      last=time;
    }
    if([...scenes.values()].some(s=>s.visible))raf=requestAnimationFrame(frame);
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const scene=scenes.get(entry.target);
      scene.visible=entry.isIntersecting;
      if(scene.visible&&reduced)render(scene,0);
    }
    if(!reduced&&!raf)raf=requestAnimationFrame(frame);
  });
  for(const canvas of all('[data-form]')){
    const form=canvas.dataset.form;
    scenes.set(canvas,{canvas,ctx:canvas.getContext('2d'),form,points:geometry(form),x:0,y:0,
      stars:Array.from({length:550},()=>[random(),random(),.45+random()*1.1])});
    observer.observe(canvas);
  }
  if(reduced){addEventListener('resize',()=>scenes.forEach(s=>render(s,0)));return}
  addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1});
  for(const deck of all('.deck')){
    deck.onpointermove=e=>{
      if(e.pointerType!=='mouse')return;
      const b=deck.getBoundingClientRect();
      deck.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*10+'deg');
      deck.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*10+'deg');
    };
    deck.onpointerleave=()=>{deck.style.removeProperty('--ry');deck.style.removeProperty('--rx')};
  }
})();
