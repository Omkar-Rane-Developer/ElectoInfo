// ---- DATA ----
const tlData = [
  { tag: "Months Before", title: "Voter Registration Opens", icon: "📝", text: "Eligible citizens must register to vote. Registration deadlines vary by region — some allow same-day registration. Check your local election authority for details." },
  { tag: "Months Before", title: "Candidate Nomination & Filing", icon: "🙋", text: "Candidates officially file paperwork to run. They must meet eligibility requirements (age, citizenship, residency) and pay a filing fee or collect signatures." },
  { tag: "Weeks Before", title: "Campaign Period Begins", icon: "📢", text: "Candidates campaign through rallies, debates, ads, and social media. This is when voters learn about candidates' platforms and policies." },
  { tag: "Weeks Before", title: "Early Voting & Absentee Ballots", icon: "🗃️", text: "Many regions allow early in-person voting or mail-in (absentee) ballots for those who cannot vote on Election Day." },
  { tag: "Election Day", title: "Polling Stations Open", icon: "🏛️", text: "Registered voters go to their assigned polling station, verify identity, receive a ballot, and cast their vote privately in a voting booth." },
  { tag: "Election Day", title: "Votes Are Counted", icon: "🔢", text: "After polls close, election officials count ballots — in-person votes, mail-in votes, and provisional ballots. Results are reported progressively." },
  { tag: "After Election", title: "Results Certified", icon: "✅", text: "Election authorities certify the official results after all votes are counted and any recounts or legal challenges are resolved." },
  { tag: "After Election", title: "Winner Takes Office", icon: "🎉", text: "The winning candidate is inaugurated and officially assumes their elected position. The democratic process is complete!" }
];

const stepsData = [
  { icon: "🪪", num: "01", title: "Register to Vote", text: "Sign up with your local election authority. You'll need proof of identity and residency. Deadlines vary by location." },
  { icon: "📍", num: "02", title: "Find Your Polling Place", text: "Use your registration info to locate your assigned voting location. Many regions also offer early voting sites." },
  { icon: "🔍", num: "03", title: "Research Candidates", text: "Study candidates' positions, track records, and policies before voting. Use official voter guides and reputable news sources." },
  { icon: "🗳️", num: "04", title: "Cast Your Vote", text: "Go to your polling place on Election Day, present your ID, receive your ballot, and vote privately. Your vote is secret." },
  { icon: "📊", num: "05", title: "Results Are Tallied", text: "All votes are counted by election officials. Provisional and mail-in ballots are verified and counted in the days following election day." },
  { icon: "⚖️", num: "06", title: "Certification & Transition", text: "Results are certified, any challenges are resolved in court, and the winner is officially declared and sworn into office." }
];

const qaData = {
  "register": ["How do I register?", "voter registration", "sign up to vote"],
  "polling": ["polling place", "where to vote", "voting location", "find my polling"],
  "id": ["what ID", "identification", "id required", "need id"],
  "absentee": ["mail-in", "absentee", "vote by mail", "early voting"],
  "age": ["voting age", "how old", "minimum age", "age to vote"],
  "result": ["how are results", "count votes", "how counted", "results announced"],
  "candidate": ["who can run", "candidate requirements", "how to become candidate", "run for office"],
  "why": ["why vote", "importance", "why is voting", "does my vote matter"]
};

const answers = {
  "register": "📝 **Voter Registration:** Visit your local election authority's website or office. You'll typically need a government-issued ID and proof of address. Many regions allow online registration. Check registration deadlines — they can range from 30 days before the election to same-day registration!",
  "polling": "📍 **Finding Your Polling Place:** Once registered, you'll receive a voter card with your polling location. You can also look it up on your local election authority's website using your registered address.",
  "id": "🪪 **ID Requirements:** Requirements vary by location. Some places require a photo ID (driver's license, passport), while others allow non-photo ID or simply a signature. Check your local rules before Election Day!",
  "absentee": "📬 **Mail-in / Absentee Voting:** Many regions allow you to request a ballot by mail if you can't vote in person. You must apply before the deadline, fill out the ballot, and return it by Election Day (postmark rules vary).",
  "age": "🎂 **Voting Age:** In most democracies, the minimum voting age is **18 years old**. Some regions allow 16 or 17-year-olds to pre-register so they're ready when they turn 18.",
  "result": "📊 **How Results Are Counted:** After polls close, election workers count in-person votes first, then mail-in and absentee ballots. Results are reported in real-time. Official results are certified days or weeks later after all ballots are verified.",
  "candidate": "🙋 **Running for Office:** Candidates must meet eligibility requirements (minimum age, citizenship, residency), file official paperwork, and often collect signatures or pay a filing fee. Requirements vary by the office being sought.",
  "why": "❤️ **Why Voting Matters:** Every vote counts! Close elections have been decided by just a handful of votes. Voting is how citizens shape their government, influence policy, and make their voices heard in a democracy."
};

const quickQs = ["How do I register?", "Where do I vote?", "What ID do I need?", "How are votes counted?", "Why should I vote?"];

const quizData = [
  { q: "What is the minimum voting age in most democracies?", opts: ["16", "18", "21", "25"], ans: 1 },
  { q: "What is an absentee ballot?", opts: ["A ballot cast after election day", "A ballot cast in another country", "A ballot submitted by mail or early", "A blank protest ballot"], ans: 2 },
  { q: "Who is responsible for counting votes?", opts: ["The winning candidate's team", "Independent election officials", "The media", "The police"], ans: 1 },
  { q: "What happens AFTER election results are announced?", opts: ["Voting starts again", "Results are certified and winner is inaugurated", "All candidates get paid", "Campaign period begins"], ans: 1 },
  { q: "What must a candidate do to officially enter a race?", opts: ["Win a debate", "Get a social media following", "File official paperwork and meet eligibility requirements", "Be appointed by the current leader"], ans: 2 }
];

// ---- TIMELINE ----
const tlContainer = document.getElementById('tlContainer');
if (tlContainer) {
  tlData.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'tl-item';
    div.innerHTML = `<div class="tl-dot"></div>
  <div class="tl-card" onclick="this.classList.toggle('open')">
    <span class="tag">${item.icon} ${item.tag}</span>
    <span class="arrow">▼</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  </div>`;
    tlContainer.appendChild(div);
    setTimeout(() => div.classList.add('visible'), i * 120);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') });
  }, { threshold: .1 });
  document.querySelectorAll('.tl-item').forEach(el => observer.observe(el));
}

// ---- STEPS ----
const stepsGrid = document.getElementById('stepsGrid');
if (stepsGrid) {
  stepsData.forEach(s => {
    const div = document.createElement('div');
    div.className = 'step-card';
    div.innerHTML = `<div class="step-icon">${s.icon}</div>
  <div class="step-num">${s.num}</div>
  <h3>${s.title}</h3>
  <p>${s.text}</p>`;
    stepsGrid.appendChild(div);
  });
}

// ---- CHAT ----
const chatBody = document.getElementById('chatBody');
if (chatBody) {
  function addMsg(text, type) {
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  addMsg("👋 Hi! I'm ElectBot. Ask me anything about the election process — registration, voting, counting, candidates, and more!", 'bot');

  const quickBtns = document.getElementById('quickBtns');
  quickQs.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'quick-btn';
    btn.textContent = q;
    btn.onclick = () => { document.getElementById('chatInput').value = q; sendMsg(); };
    quickBtns.appendChild(btn);
  });
}

function getAnswer(input) {
  const low = input.toLowerCase();
  for (const [key, triggers] of Object.entries(qaData)) {
    if (triggers.some(t => low.includes(t.toLowerCase()) || low.includes(key))) {
      return answers[key];
    }
  }
  return "🤔 Great question! I may not have a specific answer for that. Try asking about **voter registration**, **polling places**, **ID requirements**, **absentee voting**, or **how votes are counted**!";
}

function sendMsg() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  
  const cb = document.getElementById('chatBody');
  const addMsgLocal = (txt, t) => {
    const div = document.createElement('div');
    div.className = `msg ${t}`;
    div.innerHTML = txt.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    cb.appendChild(div);
    cb.scrollTop = cb.scrollHeight;
  };

  addMsgLocal(text, 'user');
  input.value = '';
  setTimeout(() => addMsgLocal(getAnswer(text), 'bot'), 500);
}

// ---- QUIZ ----
let qIdx = 0, score = 0, answered = false;
function renderQuiz() {
  const box = document.getElementById('quizBox');
  if (!box) return;
  if (qIdx >= quizData.length) {
    const pct = Math.round((score / quizData.length) * 100);
    box.innerHTML = `<div class="quiz-result">
  <div style="font-size:2rem;margin-bottom:1rem">🎉</div>
  <div class="quiz-score">${score}/${quizData.length}</div>
  <div style="color:var(--muted);margin:.5rem 0 1.5rem">Score: ${pct}% — ${pct >= 80 ? 'Excellent! You really know your elections!' : pct >= 50 ? 'Good job! Keep learning!' : 'Keep studying — you\'ll get it!'}</div>
  <button class="btn" onclick="qIdx=0;score=0;renderQuiz()">Try Again</button>
</div>`;
    return;
  }
  const q = quizData[qIdx];
  answered = false;
  box.innerHTML = `<div class="quiz-progress">Question ${qIdx + 1} of ${quizData.length} | Score: ${score}</div>
<div class="quiz-q" style="margin-top:1rem">${q.q}</div>
<div class="quiz-opts">${q.opts.map((o, i) => `<div class="quiz-opt" id="opt${i}" onclick="checkAns(${i})">${o}</div>`).join('')}</div>
<div class="quiz-nav">
  <span></span>
  <button class="btn" id="nextBtn" style="display:none" onclick="qIdx++;renderQuiz()">Next →</button>
</div>`;
}

function checkAns(i) {
  if (answered) return;
  answered = true;
  const q = quizData[qIdx];
  if (i === q.ans) score++;
  document.querySelectorAll('.quiz-opt').forEach((el, idx) => {
    el.style.pointerEvents = 'none';
    if (idx === q.ans) el.classList.add('correct');
    else if (idx === i) el.classList.add('wrong');
  });
  document.getElementById('nextBtn').style.display = 'inline-block';
}

if (document.getElementById('quizBox')) {
  renderQuiz();
}
