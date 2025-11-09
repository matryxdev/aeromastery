// Full comprehensive JavaScript with all aviation content in English

const categories = {
    pioneers: { id: 'pioneers', name: 'Pioneers & Origins', icon: '🪁', description: 'The first dreams of flight and aviation pioneers', color: '#FF2C72', missions: [
        { id: 'first-dreams', name: 'First Dreams of Flight' }, { id: 'wright-brothers', name: 'Wright Brothers (1903)' },
        { id: 'bleriot', name: 'Blériot Crosses Channel' }, { id: 'early-flights', name: 'Early Civil Flights' }]},
    military: { id: 'military', name: 'Military Aviation', icon: '⚔️', description: 'From WW1 to modern fighters', color: '#8B5CF6', missions: [
        { id: 'ww1-aviation', name: 'WW1 Aviation' }, { id: 'ww2-aces', name: 'WW2 Aces' }, { id: 'jet-era', name: 'Jet Era' },
        { id: 'f16', name: 'F-16 Fighting Falcon' }, { id: 'modern-fighters', name: 'Modern Fighters' }]},
    commercial: { id: 'commercial', name: 'Commercial Aviation', icon: '✈️', description: 'Giants of the sky', color: '#06B6D4', missions: [
        { id: 'dc3', name: 'Douglas DC-3' }, { id: 'boeing-707', name: 'Boeing 707' }, { id: 'concorde', name: 'Concorde' }, { id: 'a320', name: 'Airbus A320' }]},
    technology: { id: 'technology', name: 'Technology & Safety', icon: '⚙️', description: 'Engines and avionics', color: '#F59E0B', missions: [
        { id: 'engines', name: 'Aircraft Engines' }, { id: 'avionics', name: 'Modern Avionics' }, { id: 'safety', name: 'Aviation Safety' }]},
    future: { id: 'future', name: 'Present & Future', icon: '🚀', description: 'Ecology and AI', color: '#10B981', missions: [
        { id: 'long-haul', name: 'Modern Long-Haul' }, { id: 'eco-aviation', name: 'Eco-Aviation' }, { id: 'ai-automation', name: 'AI & Automation' }]},
    legendary: { id: 'legendary', name: 'Legendary Aircraft', icon: '🌟', description: 'Secret aircraft', color: '#EC4899', cost: 1000, special: true, missions: [
        { id: 'sr71', name: 'SR-71 Blackbird' }, { id: 'x15', name: 'X-15' }, { id: 'secrets', name: 'Secret Aircraft' }]}
};

const missionContent = {
    'wright-brothers': { title: 'Wright Brothers (1903)', subtitle: 'First powered flight', sections: [
        { title: 'Background', content: 'Wilbur and Orville Wright succeeded through rigorous scientific methodology.' },
        { title: 'Innovation', content: 'Three-axis control through wing warping was revolutionary.' },
        { title: 'Impact', content: 'December 17, 1903: first controlled, powered flight - 12 seconds, 36 meters.' }],
        funFact: 'Only 5 people witnessed the first flight!' },
    'f16': { title: 'F-16 Fighting Falcon', subtitle: 'Multirole fighter legend', sections: [
        { title: 'Development', content: 'Lightweight, agile, affordable fighter designed in the 1970s.' },
        { title: 'Innovation', content: 'First fly-by-wire fighter, intentionally aerodynamically unstable for max agility.' },
        { title: 'Impact', content: 'Over 4,600 produced. Still in production in 2025!' }],
        funFact: 'F-16 pilots can pull 9Gs - an 80kg pilot "weighs" 720kg!' },
    'concorde': { title: 'Concorde', subtitle: 'Supersonic dream', sections: [
        { title: 'Development', content: 'Franco-British supersonic airliner. First flight 1969.' },
        { title: 'Technology', content: 'Mach 2.02 (2,180 km/h). Delta wing, drooping nose, afterburning engines.' },
        { title: 'Legacy', content: 'Paris-NYC in 3.5h. Retired 2003 after 27 years.' }],
        funFact: 'Fuselage extended 15-25cm at cruise due to heat!' },
    'a320': { title: 'Airbus A320', subtitle: 'Digital revolution', sections: [
        { title: 'Development', content: 'European answer to Boeing 737, designed in 1980s.' },
        { title: 'Innovation', content: 'First airliner with fly-by-wire, glass cockpit, side-stick control.' },
        { title: 'Success', content: '11,000+ ordered. 60% of narrowbody market!' }],
        funFact: 'First airliner with a joystick instead of control column!' },
    'sr71': { title: 'SR-71 Blackbird', subtitle: 'Fastest jet ever', sections: [
        { title: 'Development', content: 'Lockheed Skunk Works, 1960s. Strategic reconnaissance.' },
        { title: 'Performance', content: 'Mach 3.3 (3,540 km/h), 85,000 ft altitude. Titanium construction.' },
        { title: 'Legacy', content: '1966-1998. Never shot down. Still holds speed records!' }],
        funFact: 'Standard evasion: accelerate and outrun the missile!' }
};

const quizzes = {
    'wright-brothers': [
        { question: 'Year of first powered flight?', options: ['1900', '1903', '1906', '1910'], answer: 1, explanation: 'December 17, 1903 at Kitty Hawk.' },
        { question: 'Main innovation?', options: ['Jet engine', 'Three-axis control', 'Landing gear', 'Metal prop'], answer: 1, explanation: 'Three-axis control via wing warping.' },
        { question: 'First flight duration?', options: ['12 seconds', '1 minute', '5 minutes', '10 minutes'], answer: 0, explanation: '12 seconds, 36 meters.' },
        { question: 'Witnesses?', options: ['100+', '50', '5', 'None'], answer: 2, explanation: 'Only 5 people witnessed it.' },
        { question: 'Wright profession?', options: ['Engineers', 'Bicycle mechanics', 'Pilots', 'Professors'], answer: 1, explanation: 'Bicycle shop owners in Dayton, Ohio.' }],
    'f16': [
        { question: 'Main innovation?', options: ['Hydraulics', 'Fly-by-wire', 'Voice control', 'Cables'], answer: 1, explanation: 'First fly-by-wire fighter.' },
        { question: 'Production total?', options: ['500', '1,500', '4,600+', '10,000'], answer: 2, explanation: 'Over 4,600 since 1976.' },
        { question: 'Seat recline angle?', options: ['10°', '20°', '30°', '45°'], answer: 2, explanation: '30° to resist G-forces.' },
        { question: 'Aerodynamic design?', options: ['Stable', 'Unstable', 'Neutral', 'Hypersonic'], answer: 1, explanation: 'Intentionally unstable for agility.' },
        { question: 'Service entry?', options: ['1974', '1978', '1985', '1990'], answer: 1, explanation: 'First flight 1974, service 1978.' }],
    'concorde': [
        { question: 'Cruising speed?', options: ['Mach 1', 'Mach 2', 'Mach 3', 'Mach 5'], answer: 1, explanation: 'Mach 2.02 (2,180 km/h).' },
        { question: 'Paris-NYC time?', options: ['1.5h', '3.5h', '5.5h', '8h'], answer: 1, explanation: '3.5 hours vs 8h subsonic.' },
        { question: 'Nose feature?', options: ['Retractable', 'Drooping', 'Radar', 'Titanium'], answer: 1, explanation: 'Drooped for visibility.' },
        { question: 'Production total?', options: ['10', '20', '50', '100'], answer: 1, explanation: 'Only 20 built.' },
        { question: 'Fuselage extension?', options: ['5cm', '15-25cm', '50cm', '1m'], answer: 1, explanation: 'Heat caused 15-25cm extension!' },
        { question: 'Retired?', options: ['1995', '2000', '2003', '2010'], answer: 2, explanation: '2003 after 27 years.' }],
    'a320': [
        { question: 'Main innovation?', options: ['Engines', 'Fly-by-wire', 'Landing gear', 'Windows'], answer: 1, explanation: 'First airliner with fly-by-wire.' },
        { question: 'Control type?', options: ['Center column', 'Side-stick', 'Wheel', 'Center stick'], answer: 1, explanation: 'Fighter-style side-stick.' },
        { question: 'Orders?', options: ['1,000', '5,000', '11,000+', '20,000'], answer: 2, explanation: '11,000+ ordered.' },
        { question: 'NEO means?', options: ['New Engine Option', 'Next Evolution', 'New European', 'Neo-tech'], answer: 0, explanation: 'New Engine Option.' },
        { question: 'A321XLR range?', options: ['3,000km', '5,500km', '8,700km', '12,000km'], answer: 2, explanation: '8,700 km range.' },
        { question: 'First flight?', options: ['1985', '1987', '1990', '1995'], answer: 1, explanation: '1987, certified 1988.' }],
    'sr71': [
        { question: 'Max speed?', options: ['Mach 2', 'Mach 2.5', 'Mach 3.3', 'Mach 5'], answer: 2, explanation: 'Mach 3.3 (3,540 km/h).' },
        { question: 'Max altitude?', options: ['50,000ft', '65,000ft', '85,000ft', '100,000ft'], answer: 2, explanation: '85,000 feet (26 km).' },
        { question: 'Main material?', options: ['Aluminum', 'Titanium', 'Carbon fiber', 'Steel'], answer: 1, explanation: 'Titanium for heat resistance.' },
        { question: 'Ground issue?', options: ['Overheating', 'Fuel leaks', 'Cooling', 'Starting'], answer: 1, explanation: 'Leaked fuel until heated by flight!' },
        { question: 'Shot down?', options: ['Never', '1 time', '5 times', '10 times'], answer: 0, explanation: 'Never shot down!' }]
};

Object.values(categories).forEach(cat => cat.missions.forEach(m => {
    if (!missionContent[m.id]) missionContent[m.id] = { title: m.name, subtitle: `Learn about ${m.name}`, sections: [
        { title: 'Overview', content: `Discover ${m.name} and its significance in aviation history.` },
        { title: 'Impact', content: 'This represents a crucial milestone in aviation development.' }], funFact: `${m.name} shaped modern aviation!` };
    if (!quizzes[m.id]) quizzes[m.id] = [
        { question: `What is ${m.name}?`, options: ['Minor', 'Major breakthrough', 'No impact', 'Unknown'], answer: 1, explanation: 'Major breakthrough in aviation.' },
        { question: `${m.name} contributed by:`, options: ['Slowing', 'Advancing tech', 'Problems', 'Nothing'], answer: 1, explanation: 'Advanced technology forward.' },
        { question: `Legacy of ${m.name}:`, options: ['Forgotten', 'Still relevant', 'Controversial', 'Minimal'], answer: 1, explanation: 'Remains relevant today.' }];
}));

const achievementsList = [
    { id: 'first-flight', name: 'First Flight', description: 'Complete 1 Pioneers mission', icon: '🪁', condition: d => d.completedMissions.some(m => m.startsWith('pioneers-')) },
    { id: 'military-historian', name: 'Military Historian', description: 'Complete all Military missions', icon: '⚔️', condition: d => categories.military.missions.every(m => d.completedMissions.includes(`military-${m.id}`)) },
    { id: 'airline-captain', name: 'Airline Captain', description: 'Complete all Commercial missions', icon: '✈️', condition: d => categories.commercial.missions.every(m => d.completedMissions.includes(`commercial-${m.id}`)) },
    { id: 'tech-master', name: 'Tech Master', description: 'Complete all Technology missions', icon: '⚙️', condition: d => categories.technology.missions.every(m => d.completedMissions.includes(`technology-${m.id}`)) },
    { id: 'future-aviator', name: 'Future Aviator', description: 'Complete all Future missions', icon: '🚀', condition: d => categories.future.missions.every(m => d.completedMissions.includes(`future-${m.id}`)) },
    { id: 'collector', name: 'Collector', description: 'Unlock Legendary category', icon: '🌟', condition: d => d.unlockedCategories.includes('legendary') }];

let userData = { aeroPoints: 0, completedMissions: [], unlockedCategories: ['pioneers', 'military', 'commercial', 'technology', 'future'], achievements: [], hasSeenWelcome: false };

function loadUserData() { const s = localStorage.getItem('aeroMasteryData'); if (s) userData = {...userData, ...JSON.parse(s)}; }
function saveUserData() { localStorage.setItem('aeroMasteryData', JSON.stringify(userData)); }
function updateAeroPointsDisplay() { document.getElementById('aeroPointsCounter').textContent = userData.aeroPoints; }
function addAeroPoints(a) { userData.aeroPoints += a; saveUserData(); updateAeroPointsDisplay(); }
function spendAeroPoints(a) { if (userData.aeroPoints >= a) { userData.aeroPoints -= a; saveUserData(); updateAeroPointsDisplay(); return true; } return false; }

function checkAchievements() {
    let newA = [];
    achievementsList.forEach(a => { if (!userData.achievements.includes(a.id) && a.condition(userData)) { userData.achievements.push(a.id); newA.push(a); }});
    if (newA.length > 0) { saveUserData(); newA.forEach(a => showToast(`🏆 ${a.name}`, 'achievement')); }
}

function renderAchievements() {
    document.getElementById('achievementsGrid').innerHTML = achievementsList.map(a => {
        const u = userData.achievements.includes(a.id);
        return `<div class="achievement-card ${u?'unlocked':'locked'}"><div class="achievement-icon">${u?a.icon:'🔒'}</div><h3>${a.name}</h3><p>${a.description}</p>${u?'<div class="achievement-badge">Unlocked ✓</div>':''}</div>`;
    }).join('');
}

function showPage(p) {
    document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));
    document.getElementById(p).classList.add('active');
    if (p === 'achievementsPage') renderAchievements();
    if (p === 'homePage') renderHomePage();
}

function renderHomePage() {
    document.getElementById('completedMissions').textContent = userData.completedMissions.length;
    document.getElementById('totalAchievements').textContent = `${userData.achievements.length}/6`;
    document.getElementById('currentLevel').textContent = userData.completedMissions.length >= 15 ? 'Expert' : userData.completedMissions.length >= 8 ? 'Intermediate' : 'Beginner';

    const next = findNextMission();
    document.getElementById('continueProgress').innerHTML = next ? `<div class="continue-content"><div class="continue-info"><span class="continue-category">${next.categoryName}</span><h3>${next.missionName}</h3><div class="progress-bar"><div class="progress-fill" style="width:${(userData.completedMissions.length/19)*100}%"></div></div><span class="progress-text">${userData.completedMissions.length}/19 completed</span></div><button class="btn-primary" onclick="openMission('${next.categoryId}','${next.missionId}')">Continue →</button></div>` : '<div class="continue-content"><div class="continue-info"><h3>🎉 All complete!</h3><p>Mastered aviation history</p></div></div>';

    document.getElementById('categoriesGrid').innerHTML = Object.values(categories).map(c => {
        const locked = c.special && !userData.unlockedCategories.includes(c.id);
        const comp = c.missions.filter(m => userData.completedMissions.includes(`${c.id}-${m.id}`)).length;
        return `<div class="category-card" style="--cat-color:${c.color}" onclick="${locked?`unlockCategory('${c.id}',${c.cost})`:`showCategory('${c.id}')`}"><div class="category-icon">${locked?'🔒':c.icon}</div><h3>${c.name}</h3><p>${c.description}</p>${locked?`<div class="category-cost">${c.cost} AP</div>`:`<div class="category-progress">${comp}/${c.missions.length}</div>`}</div>`;
    }).join('');

    const rec = userData.completedMissions.slice(-3).reverse();
    document.getElementById('recentMissions').innerHTML = rec.length > 0 ? rec.map(m => {
        const [ci, mi] = m.split('-'); const c = categories[ci]; const ms = c.missions.find(x => x.id === mi);
        return `<div class="recent-mission-card"><span class="recent-icon">${c.icon}</span><div class="recent-info"><h4>${ms.name}</h4><span class="recent-category">${c.name}</span></div><span class="recent-badge">✓</span></div>`;
    }).join('') : '<p class="empty-state">No missions yet</p>';
}

function findNextMission() {
    for (const c of Object.values(categories)) {
        if (!userData.unlockedCategories.includes(c.id)) continue;
        for (const m of c.missions) {
            const id = `${c.id}-${m.id}`;
            if (!userData.completedMissions.includes(id)) return {categoryId:c.id, categoryName:c.name, missionId:m.id, missionName:m.name};
        }
    }
    return null;
}

function showCategory(ci) {
    const c = categories[ci];
    document.getElementById('categoryContent').innerHTML = `<div class="category-header" style="background:linear-gradient(135deg,${c.color}40,${c.color}20)"><div class="category-icon-large">${c.icon}</div><h1>${c.name}</h1><p>${c.description}</p></div><div class="missions-list">${c.missions.map((m,i) => {
        const id = `${c.id}-${m.id}`; const comp = userData.completedMissions.includes(id);
        return `<div class="mission-card ${comp?'completed':''}" onclick="openMission('${c.id}','${m.id}')"><div class="mission-number">${i+1}</div><div class="mission-info"><h3>${m.name}</h3>${comp?'<span class="mission-status">✓ Completed</span>':''}</div><span class="mission-arrow">→</span></div>`;
    }).join('')}</div>`;
    showPage('categoryPage');
}

function unlockCategory(ci, cost) {
    if (spendAeroPoints(cost)) { userData.unlockedCategories.push(ci); saveUserData(); checkAchievements(); showToast(`🌟 ${categories[ci].name}`, 'success'); showCategory(ci); }
    else showModal(`<div class="modal-header"><h2>✈️ Not Enough AP</h2><p>Need ${cost} AeroPoints</p></div><div class="modal-body"><p>Current: <strong>${userData.aeroPoints}</strong></p><p>Missing: <strong>${cost-userData.aeroPoints}</strong></p></div>`);
}

let currentMissionData = null;
function openMission(ci, mi) {
    currentMissionData = {categoryId:ci, missionId:mi};
    const c = categories[ci], con = missionContent[mi];
    document.getElementById('missionContent').innerHTML = `<div class="mission-header"><span class="mission-breadcrumb">${c.name}</span><h1>${con.title}</h1><p class="mission-subtitle">${con.subtitle}</p></div>${con.sections.map(s => `<div class="mission-section"><h2>${s.title}</h2><p>${s.content}</p></div>`).join('')}${con.funFact?`<div class="fun-fact"><div class="fun-fact-title">💡 Did You Know?</div><p>${con.funFact}</p></div>`:''}<div class="mission-footer"><button class="btn-primary btn-large" onclick="startQuiz()">Take Quiz →</button></div>`;
    document.getElementById('backFromMission').onclick = () => showCategory(ci);
    showPage('missionPage');
}

let currentQuiz = null, currentQuestionIndex = 0, quizScore = 0, shuffledQuestions = [];
function startQuiz() {
    const {categoryId, missionId} = currentMissionData, q = quizzes[missionId];
    if (!q) { showToast('Quiz unavailable', 'info'); return; }
    shuffledQuestions = shuffleArray([...q]).map(x => {
        const opts = x.options.map((o,i) => ({text:o, originalIndex:i}));
        const shuf = shuffleArray(opts);
        return {...x, shuffledOptions:shuf, answer:shuf.findIndex(o => o.originalIndex === x.answer)};
    });
    currentQuiz = {categoryId, missionId}; currentQuestionIndex = 0; quizScore = 0;
    renderQuestion(); showPage('quizPage');
}

function shuffleArray(a) { const r = [...a]; for (let i = r.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [r[i],r[j]] = [r[j],r[i]]; } return r; }

function renderQuestion() {
    const q = shuffledQuestions[currentQuestionIndex];
    document.getElementById('quizContent').innerHTML = `<div class="quiz-header"><div class="quiz-progress"><div class="quiz-progress-bar" style="width:${(currentQuestionIndex/shuffledQuestions.length)*100}%"></div></div><div class="quiz-info"><span>Question ${currentQuestionIndex+1}/${shuffledQuestions.length}</span><span>Score: ${quizScore}/${currentQuestionIndex}</span></div></div><div class="quiz-question"><h2>${q.question}</h2></div><div class="quiz-options">${q.shuffledOptions.map((o,i) => `<button class="quiz-option" onclick="selectAnswer(${i})"><span class="option-letter">${String.fromCharCode(65+i)}</span><span class="option-text">${o.text}</span></button>`).join('')}</div>`;
}

function selectAnswer(si) {
    const q = shuffledQuestions[currentQuestionIndex], correct = si === q.answer;
    if (correct) quizScore++;
    document.querySelectorAll('.quiz-option').forEach((o,i) => { o.disabled = true; if (i === q.answer) o.classList.add('correct'); else if (i === si) o.classList.add('incorrect'); });
    const c = document.getElementById('quizContent');
    const f = document.createElement('div'); f.className = `quiz-feedback ${correct?'correct':'incorrect'}`;
    f.innerHTML = `<div class="feedback-icon">${correct?'✓':'✗'}</div><div class="feedback-content"><h3>${correct?'Correct!':'Incorrect'}</h3><p>${q.explanation}</p></div>`;
    c.appendChild(f);
    const b = document.createElement('button'); b.className = 'btn-primary btn-large';
    b.textContent = currentQuestionIndex < shuffledQuestions.length-1 ? 'Next →' : 'Results';
    b.onclick = () => { currentQuestionIndex++; if (currentQuestionIndex < shuffledQuestions.length) renderQuestion(); else showQuizResults(); };
    c.appendChild(b);
}

function showQuizResults() {
    const pct = Math.round((quizScore/shuffledQuestions.length)*100), pass = pct >= 70, perfect = pct === 100;
    document.getElementById('quizContent').innerHTML = `<div class="quiz-results"><div class="results-icon ${pass?'success':'fail'}">${pass?'🎉':'📚'}</div><h1>${pass?'Complete!':'Try Again'}</h1><div class="results-score"><div class="score-circle"><span class="score-percentage">${pct}%</span></div><p>${quizScore}/${shuffledQuestions.length} correct</p></div>${pass?`<div class="results-rewards"><h3>Rewards</h3><div class="reward-item"><span class="reward-icon">⭐</span><span>+${perfect?150:100} AP</span></div>${perfect?'<div class="reward-bonus">🌟 Perfect: +50 AP</div>':''}</div>`:'<div class="results-message"><p>Need 70% to pass</p><p>Review and retry!</p></div>'}<div class="results-actions">${pass?'<button class="btn-primary btn-large" onclick="completeQuiz()">Continue →</button>':`<button class="btn-primary" onclick="openMission('${currentQuiz.categoryId}','${currentQuiz.missionId}')">Review</button><button class="btn-secondary" onclick="startQuiz()">Retry</button>`}</div></div>`;
    if (pass) {
        const id = `${currentQuiz.categoryId}-${currentQuiz.missionId}`;
        if (!userData.completedMissions.includes(id)) { userData.completedMissions.push(id); const pts = perfect?150:100; addAeroPoints(pts); saveUserData(); checkAchievements(); showToast(`✈️ +${pts} AP`, 'success'); }
    }
}

function completeQuiz() { showPage('homePage'); renderHomePage(); }
function showModal(h) { document.getElementById('modalContent').innerHTML = h; document.getElementById('genericModal').style.display = 'flex'; }
function closeModal() { document.getElementById('genericModal').style.display = 'none'; }
function showToast(m, t='info') { const x = document.getElementById('toast'); x.textContent = m; x.className = `toast show ${t}`; setTimeout(() => x.classList.remove('show'), 3000); }

document.addEventListener('DOMContentLoaded', () => {
    loadUserData(); updateAeroPointsDisplay(); renderHomePage();
    document.getElementById('welcomePopup').style.display = userData.hasSeenWelcome ? 'none' : 'flex';
    document.getElementById('closeWelcome').addEventListener('click', () => { userData.hasSeenWelcome = true; saveUserData(); document.getElementById('welcomePopup').style.display = 'none'; });
    document.getElementById('changelogBtn').addEventListener('click', () => showPage('changelogPage'));
    document.getElementById('achievementsBtn').addEventListener('click', () => showPage('achievementsPage'));
});
