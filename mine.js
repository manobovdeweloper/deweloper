const canvas = document.getElementById('singularityCanvas');
const ctx = canvas.getContext('2d');
const cursor = document.getElementById('custom-cursor');
const dna = document.getElementById('dna-stream');

// 1. Intro sequence
const introText = document.getElementById('intro-text');
const lines = ["> INITIALIZING SINGULARITY...", "> BYPASSING FIREWALL...", "> ACCESSING MANOPOV DATA...", "> CONNECTION SECURE.", "> WELCOME TO THE CORE."];
let lineIdx = 0;

function typeIntro() {
    if(lineIdx < lines.length) {
        introText.innerHTML += lines[lineIdx] + "<br>";
        lineIdx++;
        setTimeout(typeIntro, 400);
    } else {
        setTimeout(() => document.getElementById('intro-overlay').style.display = 'none', 1000);
    }
}
typeIntro();

// 2. Gravitational Particle System
let particles = [];
let mouse = { x: -100, y: -100 };

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for(let i=0; i<200; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            color: '#00ffcc',
            angle: Math.random() * Math.PI * 2,
            speed: 0.02 + Math.random() * 0.05
        });
    }
}

function animate() {
    ctx.fillStyle = 'rgba(0, 3, 5, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // Gravitational pull to mouse
        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let dist = Math.sqrt(dx*dx + dy*dy);
        
        if(dist < 300) {
            p.x += dx * 0.02;
            p.y += dy * 0.02;
        }

        p.x += Math.cos(p.angle);
        p.y += Math.sin(p.angle);
        p.angle += p.speed;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fill();
    });
    requestAnimationFrame(animate);
}

// 3. DNA Stream
setInterval(() => {
    let chars = "ATCG10";
    let str = "";
    for(let i=0; i<30; i++) str += chars[Math.floor(Math.random()*chars.length)];
    dna.innerText = str;
}, 100);

// 4. Mouse Interactions
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.transform = `translate(-50%, -50%) rotate(${e.clientX / 5}deg)`;
});

window.addEventListener('resize', init);
init(); animate();