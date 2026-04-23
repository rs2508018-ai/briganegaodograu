// Elementos DOM
const voteNegao = document.getElementById('vote-negao');
const voteYtallo = document.getElementById('vote-ytallo');
const votesNegao = document.getElementById('votes-negao');
const votesYtallo = document.getElementById('votes-ytallo');
const percentNegao = document.getElementById('percent-negao');
const percentYtallo = document.getElementById('percent-ytallo');
const barNegao = document.getElementById('bar-negao');
const barYtallo = document.getElementById('bar-ytallo');
const message = document.getElementById('vote-message');
const onlineCount = document.getElementById('online-count');
const countdown = document.getElementById('countdown');

// Dados de votos
let totalVotesNegao = parseInt(localStorage.getItem('votesNegao')) || 0;
let totalVotesYtallo = parseInt(localStorage.getItem('votesYtallo')) || 0;
let hasVoted = localStorage.getItem('hasVoted') === 'true';

// Atualizar display inicial
updateVotes();

// Contador online simulado
function updateOnlineCount() {
    const count = Math.floor(Math.random() * 1000) + 100; // Simulado
    onlineCount.textContent = count;
}
updateOnlineCount();
setInterval(updateOnlineCount, 30000); // Atualizar a cada 30s

// Timer regressivo para uma data futura (ex: 1 hora a partir de agora)
const targetDate = new Date().getTime() + 3600000; // 1 hora
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance > 0) {
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        countdown.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else {
        countdown.textContent = 'Luta Iniciada!';
    }
}
setInterval(updateCountdown, 1000);

// Função para atualizar votos e porcentagens
function updateVotes() {
    const total = totalVotesNegao + totalVotesYtallo;
    const percentN = total > 0 ? Math.round((totalVotesNegao / total) * 100) : 0;
    const percentY = total > 0 ? Math.round((totalVotesYtallo / total) * 100) : 0;

    votesNegao.textContent = totalVotesNegao;
    votesYtallo.textContent = totalVotesYtallo;
    percentNegao.textContent = percentN + '%';
    percentYtallo.textContent = percentY + '%';
    barNegao.style.width = percentN + '%';
    barYtallo.style.width = percentY + '%';
}

// Função para votar
function vote(fighter) {
    if (hasVoted) {
        showMessage('Você já votou nesta sessão!');
        return;
    }

    if (fighter === 'negao') {
        totalVotesNegao++;
    } else {
        totalVotesYtallo++;
    }

    hasVoted = true;
    localStorage.setItem('votesNegao', totalVotesNegao);
    localStorage.setItem('votesYtallo', totalVotesYtallo);
    localStorage.setItem('hasVoted', 'true');

    updateVotes();
    showMessage('Seu voto foi computado!');
    animateVote();
}

// Animação ao votar (confete simples)
function animateVote() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.textContent = '🎉';
    confetti.style.position = 'fixed';
    confetti.style.top = '50%';
    confetti.style.left = '50%';
    confetti.style.fontSize = '3em';
    confetti.style.animation = 'confetti-fall 2s ease-out';
    document.body.appendChild(confetti);
    setTimeout(() => document.body.removeChild(confetti), 2000);
}

// CSS para confete (adicionar ao styles.css, mas aqui inline para simplicidade)
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Mostrar mensagem
function showMessage(text) {
    message.textContent = text;
    message.style.opacity = '1';
    setTimeout(() => message.style.opacity = '0', 3000);
}

// Event listeners
voteNegao.addEventListener('click', () => vote('negao'));
voteYtallo.addEventListener('click', () => vote('ytallo'));