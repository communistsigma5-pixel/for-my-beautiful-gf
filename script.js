// Translated message in English
const msg = "I know I messed up, and I'm not trying to make any excuses. All I truly want is for you to know how deeply sorry I am, Malak. 🤍";
let i = 0;

function start() {
    document.getElementById('overlay').remove();
    const mainSec = document.getElementById('main');
    mainSec.classList.remove('hide');
    type();
}

// Auto-typing effect
function type() {
    if (i < msg.length) {
        document.getElementById('text').textContent += msg[i++];
        setTimeout(type, 45);
    }
}

function showQ() {
    document.getElementById('continueBtn').classList.add('hide');
    document.getElementById('q').classList.remove('hide');
}

// Smart running No button
const noBtn = document.getElementById('no');
noBtn.onmouseover = () => {
    noBtn.style.position = 'fixed';
    const randomX = Math.random() * 75 + 10; // between 10% and 85%
    const randomY = Math.random() * 75 + 10; 
    noBtn.style.left = randomX + '%';
    noBtn.style.top = randomY + '%';
};

function endMsg() {
    document.getElementById('q').classList.add('hide');
    document.getElementById('text').classList.add('hide');
    document.getElementById('end').classList.remove('hide');
}

// continuous falling hearts and blossoms
setInterval(() => {
    let s = document.createElement('span');
    s.textContent = Math.random() > 0.5 ? '❤️' : '🌸';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = (16 + Math.random() * 24) + 'px';
    
    const duration = 5 + Math.random() * 4;
    s.style.animationDuration = duration + 's';
    
    document.querySelector('.hearts').appendChild(s);
    setTimeout(() => s.remove(), duration * 1000);
}, 350);

// Password verification (New password: iloveyou)
function checkPassword() {
    const enteredPass = document.getElementById('password').value;
    if (enteredPass.toLowerCase() === 'iloveyou') {
        document.getElementById('passwordScreen').style.display = 'none';
    } else {
        document.getElementById('error').textContent = 'Incorrect password. Try again! 💕';
    }
}