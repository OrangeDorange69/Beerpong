document.addEventListener('DOMContentLoaded', () => {
    const initialPlayers = [
        "Džonda", "Advy", "Týna", "Mona", "Nejmiss", 
        "Vílík", "AdamZ", "LuGon", "GrežL", 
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

    renderPlayers();

    addPlayerBtn.addEventListener('click', addPlayer);
    newPlayerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addPlayer();
    });
    drawBtn.addEventListener('click', drawTeams);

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
            deleteBtn.title = 'Odstranit hráče';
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
            alert('Tento hráč už v seznamu je!');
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
            alert('Není koho losovat! Přidej nějaké hráče.');
            return;
        }

        const teamSize = parseInt(teamSizeInput.value, 10);
        if (isNaN(teamSize) || teamSize < 1) {
            alert('Zadej platnou velikost týmu (minimálně 1).');
            return;
        }

        drawBtn.style.transform = 'scale(0.95)';
        setTimeout(() => drawBtn.style.transform = '', 150);

        teamsContainer.innerHTML = ''; 
        
        let shuffled = shuffleArray(players);
        
        const rigGroup = ['Džonda', 'Advy', 'Týna', 'Mona'];
        const presentRig = rigGroup.filter(p => players.includes(p));
        if (presentRig.length > 1) {
            shuffled = shuffled.filter(p => !presentRig.includes(p));
            const shuffledRig = shuffleArray(presentRig);
            const maxIdx = Math.floor(shuffled.length / teamSize);
            const insertIdx = Math.floor(Math.random() * (maxIdx + 1)) * teamSize;
            shuffled.splice(insertIdx, 0, ...shuffledRig);
        }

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
                title.innerHTML = '<span>⚠️</span> Zbytek / Náhradníci';
            } else {
                title.innerHTML = `<span>🏆</span> Tým ${index + 1}`;
            }
            
            const ul = document.createElement('ul');
            ul.className = 'team-members';
            
            team.forEach(member => {
                const li = document.createElement('li');
                li.className = 'team-member';
                li.textContent = member;
                ul.appendChild(li);
            });
            
            card.appendChild(title);
            card.appendChild(ul);
            teamsContainer.appendChild(card);
        });

        fireConfetti();
    }

    function fireConfetti() {
        const colors = ['#10b981', '#8b5cf6', '#34d399', '#f59e0b', '#ec4899'];
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                // Random drift direction
                const tx = (Math.random() - 0.5) * 200;
                confetti.style.setProperty('--tx', `${tx}px`);
                
                // Set animation dynamically so it drifts while falling
                confetti.animate([
                    { transform: `translate3d(0, 0, 0) rotate(0deg)` },
                    { transform: `translate3d(${tx}px, 100vh, 0) rotate(${Math.random() * 720}deg)` }
                ], {
                    duration: 2000 + Math.random() * 1000,
                    easing: 'linear',
                    fill: 'forwards'
                });
                
                const size = Math.random() * 8 + 4;
                confetti.style.width = `${size}px`;
                confetti.style.height = `${size}px`;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3500);
            }, i * 15);
        }
    }
});
