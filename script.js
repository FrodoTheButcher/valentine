const yes = document.getElementById("yes");
const no = document.getElementById("no");
const btns = document.getElementById("btns");
const result = document.getElementById("result");
const card = document.getElementById("card");
const again = document.getElementById("again");

const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
  const r = card.getBoundingClientRect();
  canvas.width = Math.floor(r.width * devicePixelRatio);
  canvas.height = Math.floor(r.height * devicePixelRatio);
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// background hearts
const heartsWrap = document.querySelector(".bg-hearts");
for(let i=0;i<18;i++){
  const h = document.createElement("div");
  h.className = "heart";
  const left = Math.random()*100;
  const size = 10 + Math.random()*18;
  const dur = 6 + Math.random()*8;
  const delay = Math.random()*-12;
  h.style.left = left + "%";
  h.style.bottom = (-20 - Math.random()*80) + "px";
  h.style.width = size + "px";
  h.style.height = size + "px";
  h.style.animationDuration = dur + "s";
  h.style.animationDelay = delay + "s";
  h.style.opacity = (0.12 + Math.random()*0.22).toFixed(2);
  heartsWrap.appendChild(h);
}

// "NO" runs away
function moveNo(){
  const area = btns.getBoundingClientRect();
  const b = no.getBoundingClientRect();

  const maxX = area.width - b.width;
  const maxY = 80; // keep it near buttons area

  const x = Math.max(0, Math.min(maxX, Math.random() * maxX));
  const y = Math.random() * maxY - 20;

  no.style.position = "absolute";
  no.style.left = x + "px";
  no.style.top = y + "px";
}

no.addEventListener("mouseenter", moveNo);
no.addEventListener("touchstart", (e) => { e.preventDefault(); moveNo(); }, {passive:false});

// confetti
function confettiBurst(){
  const r = card.getBoundingClientRect();
  const cx = r.width/2;
  const cy = 70;

  const parts = [];
  const count = 160;

  for(let i=0;i<count;i++){
    const a = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random()*6;
    parts.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 2,
      g: 0.12 + Math.random()*0.12,
      s: 2 + Math.random()*4,
      rot: Math.random()*Math.PI,
      vr: (Math.random()-0.5)*0.3,
      life: 60 + Math.random()*40
    });
  }

  let frame = 0;
  function tick(){
    frame++;
    ctx.clearRect(0,0,r.width,r.height);

    parts.forEach(p=>{
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 1;

      // random color each draw (simple and cute)
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = `hsl(${Math.floor(Math.random()*360)}, 90%, 60%)`;
      ctx.fillRect(-p.s/2, -p.s/2, p.s, p.s*1.6);
      ctx.restore();
    });

    // remove dead
    for(let i=parts.length-1;i>=0;i--){
      if(parts[i].life <= 0 || parts[i].y > r.height + 30) parts.splice(i,1);
    }

    if(parts.length > 0 && frame < 220){
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0,0,r.width,r.height);
    }
  }
  requestAnimationFrame(tick);
}

yes.addEventListener("click", () => {
  btns.classList.add("hidden");
  result.classList.remove("hidden");
  confettiBurst();
});

again.addEventListener("click", () => {
  result.classList.add("hidden");
  btns.classList.remove("hidden");
  no.style.position = "relative";
  no.style.left = "";
  no.style.top = "";
  resizeCanvas();
});