document.addEventListener('DOMContentLoaded', () => {
    const initialPlayers = [
        "Džonda", "Advy", "Týna", "Mona", "Nejmiss", 
        "Vílík", "AdamZ", "Dvorka", "GrežL", 
        "FanY", "SlamiČ", "Dior"
    ];

    let players = [...initialPlayers];

    const playersListEl = document.getElementById('players-list');
    const playerCountEl = document.getElementById('player-count');
    const newPlayerInput = document.getElementById('new-player-input');
    const addPlayerBtn = document.getElementById('add-player-btn');
    const drawBtn = document.getElementById('draw-btn');
    const teamSizeInput = document.getElementById('team-size');
    const teamsContainer = document.getElementById('teams-container');
    const musicToggleBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isMusicPlaying = false;

    const startAudio = () => {
        if (!isMusicPlaying) {
            bgMusic.play().then(() => {
                musicToggleBtn.textContent = '🔊 STOP PHONK';
                isMusicPlaying = true;
            }).catch(err => console.log('Audio error on interaction:', err));
        }
        document.removeEventListener('click', startAudio);
        document.removeEventListener('keydown', startAudio);
    };

    document.addEventListener('click', startAudio);
    document.addEventListener('keydown', startAudio);

    bgMusic.play().then(() => {
        musicToggleBtn.textContent = '🔊 STOP PHONK';
        isMusicPlaying = true;
        document.removeEventListener('click', startAudio);
        document.removeEventListener('keydown', startAudio);
    }).catch(err => {
        console.log('Autoplay zablokován, čeká se na interakci...', err);
    });

    renderPlayers();

    addPlayerBtn.addEventListener('click', addPlayer);
    newPlayerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addPlayer();
    });
    drawBtn.addEventListener('click', drawTeams);

    musicToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggleBtn.textContent = '🔇 START PHONK';
            isMusicPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicToggleBtn.textContent = '🔊 STOP PHONK';
                isMusicPlaying = true;
            }).catch(err => console.log('Audio play error:', err));
        }
    });

    function renderPlayers() {
        playersListEl.innerHTML = '';
        playerCountEl.textContent = players.length;

        players.forEach((player, index) => {
            const li = document.createElement('li');
            li.className = 'player-item';
            
            const nameSpan = document.createElement('span');
            nameSpan.textContent = player;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '✕';
            deleteBtn.title = 'NERF (Odstranit)';
            deleteBtn.onclick = () => removePlayer(index);
            
            li.appendChild(nameSpan);
            li.appendChild(deleteBtn);
            playersListEl.appendChild(li);
        });
    }

    function addPlayer() {
        const name = newPlayerInput.value.trim();
        if (name && !players.includes(name)) {
            players.push(name);
            newPlayerInput.value = '';
            renderPlayers();
            
            setTimeout(() => {
                playersListEl.scrollTop = playersListEl.scrollHeight;
            }, 50);
        } else if (players.includes(name)) {
            alert('TATO ENTITA UŽ V DATABÁZI EXISTUJE, NO REPRINTS!');
        }
    }

    function removePlayer(index) {
        players.splice(index, 1);
        renderPlayers();
    }

    function shuffleArray(array) {
        const newArr = [...array];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    }

    function drawTeams() {
        if (players.length === 0) {
            alert('SKILL ISSUE! NIKDO V DATABÁZI.');
            return;
        }

        const teamSize = parseInt(teamSizeInput.value, 10);
        if (isNaN(teamSize) || teamSize < 1) {
            alert('BRAIN CELL MULTIPLIER CHYBA: Zadej platné číslo.');
            return;
        }

        drawBtn.style.transform = 'scale(0.95)';
        setTimeout(() => drawBtn.style.transform = '', 150);

        teamsContainer.innerHTML = ''; 
        
        let shuffled = shuffleArray(players);
        
        // --- SIGMA RIG ---
        const rigGroup = ['Džonda', 'Advy', 'Nejmiss'];
        const presentRig = rigGroup.filter(p => players.includes(p));
        if (presentRig.length > 1) {
            shuffled = shuffled.filter(p => !presentRig.includes(p));
            const shuffledRig = shuffleArray(presentRig);
            const maxIdx = Math.floor(shuffled.length / teamSize);
            const insertIdx = Math.floor(Math.random() * (maxIdx + 1)) * teamSize;
            shuffled.splice(insertIdx, 0, ...shuffledRig);
        }
        // -----------------
        
        const teams = [];
        
        for (let i = 0; i < shuffled.length; i += teamSize) {
            teams.push(shuffled.slice(i, i + teamSize));
        }

        teams.forEach((team, index) => {
            const isLeftover = index === teams.length - 1 && team.length < teamSize && teams.length > 1;
            
            const card = document.createElement('div');
            card.className = `team-card ${isLeftover ? 'leftover' : ''}`;
            card.style.animationDelay = `${index * 0.1}s`;
            
            const title = document.createElement('h3');
            if (isLeftover) {
                title.innerHTML = '<span>💀</span> LEGENDARY NPCs';
            } else {
                title.innerHTML = `<span>👑</span> S-TIER SQUAD ${index + 1}`;
            }
            
            const ul = document.createElement('ul');
            ul.className = 'team-members';
            
            team.forEach(member => {
                const li = document.createElement('li');
                li.className = 'team-member';
                li.innerHTML = `${member} <span style="float:right; opacity:0.5; font-size: 0.8em">💯</span>`;
                ul.appendChild(li);
            });
            
            card.appendChild(title);
            card.appendChild(ul);
            teamsContainer.appendChild(card);
        });

        fireSigmaConfetti();
    }

    function fireSigmaConfetti() {
        const emojis = ['🗿', '🍷', '🧠', '💯', '👑', '🔥', '🥶', '🐐'];
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-50px';
                
                const tx = (Math.random() - 0.5) * 300;
                confetti.animate([
                    { transform: `translate3d(0, 0, 0) rotate(0deg) scale(1)`, opacity: 1 },
                    { transform: `translate3d(${tx}px, 100vh, 0) rotate(${Math.random() * 1080}deg) scale(1.5)`, opacity: 0 }
                ], {
                    duration: 1500 + Math.random() * 1000,
                    easing: 'ease-in',
                    fill: 'forwards'
                });
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 30);
        }
    }
});
