const turma = [
    'Allan Galdino',
    'Amanda Ribeiro',
    'Diogo Möller',
    'Felipe Azambuja',
    'Gabriel Ravazzoli',
    'Gabriel Vargas',
    'Hiady Yasmin',
    'João Guilherme',
    'João Pedro',
    'Júlia Valentim',
    'Kamila Endo',
    'Kauã Oliveira',
    'Leonardo Aquino',
    'Lídia Rosa',
    'Manuela Almeida',
    'Pedro Miguel',
    'Renata Bueno',
    'Soraya Oliveira'
];

const signatures = turma.map(n => n.split(' ').slice(0, 2).join(' '));

const classListEl = document.getElementById('classList');
const surprise = document.getElementById('surprise');
const sigEl = document.getElementById('signatures');
const nameArea = document.getElementById('nameFloatArea'); // <-- NOVO

function makeFloatingNames() {
    const box = nameArea.getBoundingClientRect(); // usa o tamanho da área certa

    signatures.forEach((name, i) => {
        const d = document.createElement('div');
        d.className = "floatingSig";
        d.textContent = name;

        let x = Math.random() * (box.width - 120);
        let y = Math.random() * (box.height - 60);

        d.style.left = x + "px";
        d.style.top = y + "px";
        d.style.animationDelay = `${i * 0.5}s`;

        nameArea.appendChild(d); // <-- AGORA VAI PARA A ÁREA CERTA
    });
}

// ⚠ Tornamos o signatures um container "vazio", as DIVs serão absolutas
sigEl.style.position = "relative";

function populateLists() {
    if (classListEl.dataset.filled === 'true') return;

    // lista normal
    turma.forEach((p, i) => {
        const el = document.createElement('div');
        el.style.padding = '6px 8px';
        el.style.borderBottom = '1px dashed rgba(255,255,255,0.05)';
        el.textContent = `${i + 1}. ${p}`;
        classListEl.appendChild(el);
    });

    // aguarda modal aparecer para ter tamanho correto
    setTimeout(() => makeFloatingNames(), 400);

    classListEl.dataset.filled = 'true';
}

function setRandomPos(el, maxW, maxH) {
    const x = Math.random() * maxW;
    const y = Math.random() * maxH + 40; // +40 para não encostar no topo
    el.style.left = x + "px";
    el.style.top = y + "px";
}


// animações globais
const style = document.createElement('style');
style.textContent = `
@keyframes rise {
    0%{transform:translateY(0) scale(0.8);opacity:0}
    20%{opacity:0.45}
    100%{transform:translateY(-120px) scale(1.8);opacity:0}
}

@keyframes floatName {
    0%   { opacity:0; transform:translateY(0) scale(.85); }
    10%  { opacity:1; }
    50%  { transform:translateY(-18px) scale(1); opacity:1; }
    90%  { opacity:1; }
    100% { opacity:0; transform:translateY(0) scale(.85); }
}

.floatingSig {
    position:absolute;
    font-weight:700;
    color:white;
    font-size:17px;
    opacity:0;
    pointer-events:none;
    animation:floatName 4s ease-in-out infinite;
    white-space:nowrap;
}

`;
document.head.appendChild(style);

// botões
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const badge = document.getElementById('badge');

btnYes.addEventListener('click', () => {
    badge.style.transform = 'translateY(-6px) scale(1.02)';
    setTimeout(() => badge.style.transform = 'translateY(0) scale(1)', 420);

    populateLists();

    surprise.classList.add('show');
    surprise.setAttribute('aria-hidden', 'false');

    const logos = document.getElementById("techLogos");
    logos.classList.add("show");

    startConfetti();
    burstFireworks();
});

// botão NÃO escapa
btnNo.addEventListener('mousemove', () => {
    const offsetX = (Math.random() * 60 - 30);
    const offsetY = (Math.random() * 30 - 15);
    btnNo.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
});
btnNo.addEventListener('mouseleave', () => {
    btnNo.style.transform = 'translate(0,0)';
});

// toast
function showToast(txt) {
    const t = document.createElement('div');
    t.textContent = txt;
    t.style.position = 'fixed';
    t.style.left = '50%';
    t.style.transform = 'translateX(-50%)';
    t.style.bottom = '48px';
    t.style.padding = '10px 14px';
    t.style.borderRadius = '10px';
    t.style.background = 'rgba(0,0,0,0.5)';
    t.style.backdropFilter = 'blur(6px)';
    t.style.zIndex = 999;
    document.body.appendChild(t);

    setTimeout(() => {
        t.style.transition = 'all 420ms ease';
        t.style.opacity = '0';
        t.style.transform = 'translateX(-50%) translateY(8px)';
    }, 2200);
    setTimeout(() => t.remove(), 2800);
}

// confetti
const canvas = document.getElementById('fx');
const ctx = canvas.getContext('2d');
let W = canvas.width = innerWidth;
let H = canvas.height = innerHeight;

window.addEventListener('resize', () => {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
});

let confettiParticles = [];
let confettiRunning = false;

function Confetto(x, y, dx, dy, color, size) {
    this.x = x; this.y = y;
    this.vx = dx; this.vy = dy;
    this.color = color; this.size = size;
    this.rot = Math.random() * 360;
    this.spin = (Math.random() - 0.5) * 10;
}
Confetto.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05;
    this.vx *= 0.995;
    this.rot += this.spin;
};
Confetto.prototype.draw = function(ctx){
    ctx.save();
    ctx.translate(this.x,this.y);
    ctx.rotate(this.rot*Math.PI/180);
    ctx.fillStyle=this.color;
    ctx.fillRect(-this.size/2,-this.size/2,this.size,this.size*0.6);
    ctx.restore();
};

function startConfetti() {
    const colors=['#ffca28','#7c4dff','#00b894','#00a3ff','#ff6b6b'];

    for(let i=0;i<220;i++){
        const x=Math.random()*W;
        const y=-20+Math.random()*60;
        const dx=(Math.random()-0.5)*4;
        const dy=(Math.random()*2)+0.5;
        const c=colors[Math.floor(Math.random()*colors.length)];
        confettiParticles.push(new Confetto(x,y,dx,dy,c,6+Math.random()*8));
    }

    if(!confettiRunning) animateConfetti();
}

function animateConfetti(){
    confettiRunning=true;
    ctx.clearRect(0,0,W,H);

    for(let i=confettiParticles.length-1;i>=0;i--){
        const p=confettiParticles[i];
        p.update(); p.draw(ctx);

        if(p.y>H+30||p.x<-30||p.x>W+30)
            confettiParticles.splice(i,1);
    }

    if(confettiParticles.length>0)
        requestAnimationFrame(animateConfetti);
    else{
        confettiRunning=false;
        ctx.clearRect(0,0,W,H);
    }
}

// sem fogos
function burstFireworks(){}

// estrelas
const starCanvas=document.createElement('canvas');
starCanvas.className='starfield';
document.body.appendChild(starCanvas);

const sctx=starCanvas.getContext('2d');
function resizeStars(){ starCanvas.width=innerWidth; starCanvas.height=innerHeight; }
resizeStars();
window.addEventListener('resize',resizeStars);

const stars=Array.from({length:120}).map(()=>({
    x:Math.random()*innerWidth,
    y:Math.random()*innerHeight,
    r:Math.random()*1.8,
    a:0.2+Math.random()*0.8,
    dy:0.1+Math.random()*0.6
}));

function drawStars(){
    sctx.clearRect(0,0,starCanvas.width,starCanvas.height);

    for(let st of stars){
        sctx.beginPath();
        sctx.globalAlpha=st.a;
        sctx.fillStyle='#fff';
        sctx.arc(st.x,st.y,st.r,0,Math.PI*2);
        sctx.fill();
        st.y-=st.dy;
        if(st.y<-10) st.y=starCanvas.height+10;
    }
    requestAnimationFrame(drawStars);
}
drawStars();

window.addEventListener('keydown',e=>{
    if(e.key.toLowerCase()==='f'){
        showToast('"Frodo" ativado — olá, professor Leandro!');
    }
});
