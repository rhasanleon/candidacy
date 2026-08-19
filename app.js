const STORAGE_KEY = 'research-reading-notebook-v1';

const seedPapers = [
  // Kara core
  {id:'kara-yuksel-2023-mor', title:'Convergence of Finite Memory Q-Learning for POMDPs and Near Optimality of Learned Policies Under Filter Stability', authors:'Ali D. Kara & Serdar Yüksel', venue:'Mathematics of Operations Research 48(4)', year:'2023', category:'Kara — Core', priority:1},
  {id:'kara-yuksel-2024-tmlr', title:'Q-Learning for Stochastic Control under General Information Structures and Non-Markovian Environments', authors:'Ali D. Kara & Serdar Yüksel', venue:'Transactions on Machine Learning Research', year:'2024', category:'Kara — Core', priority:1},
  {id:'kara-yuksel-2024-cdc-survey', title:'Partially Observed Optimal Stochastic Control: Regularity, Optimality, Approximations, and Learning', authors:'Ali D. Kara & Serdar Yüksel', venue:'IEEE CDC', year:'2024', category:'Kara — Core', priority:1},
  {id:'kara-yuksel-2022-jmlr', title:'Near Optimality of Finite Memory Feedback Policies in POMDPs', authors:'Ali D. Kara & Serdar Yüksel', venue:'Journal of Machine Learning Research 23(11)', year:'2022', category:'Kara — Core', priority:1},
  {id:'kara-yuksel-2020-sicon', title:'Robustness to Incorrect System Models in Stochastic Control', authors:'Ali D. Kara & Serdar Yüksel', venue:'SIAM Journal on Control and Optimization 58(2)', year:'2020', category:'Kara — Core', priority:1},

  // Kara second level
  {id:'kara-saldi-yuksel-2023-jmlr', title:'Q-Learning for MDPs with General Spaces: Convergence and Near Optimality via Quantization under Weak Continuity', authors:'Ali D. Kara, Naci Saldi & Serdar Yüksel', venue:'Journal of Machine Learning Research 24(199)', year:'2023', category:'Kara — Supporting', priority:2},
  {id:'bayraktar-kara-2024-sicon', title:'Infinite Horizon Average Cost Optimality Criteria for Mean-Field Control', authors:'Erhan Bayraktar & Ali D. Kara', venue:'SIAM Journal on Control and Optimization 62(5)', year:'2024', category:'Kara — Supporting', priority:2},
  {id:'bayraktar-bauerle-kara-2025-amo', title:'Finite Approximations for Mean-Field Type Multi-Agent Control and Their Near Optimality', authors:'Erhan Bayraktar, Nicole Bäuerle & Ali D. Kara', venue:'Applied Mathematics & Optimization 92(1)', year:'2025', category:'Kara — Supporting', priority:2},
  {id:'bayraktar-kara-2025-jmlr', title:'Learning with Linear Function Approximations in Mean-Field Control', authors:'Erhan Bayraktar & Ali D. Kara', venue:'Journal of Machine Learning Research 26(192)', year:'2025', category:'Kara — Supporting', priority:2},
  {id:'kara-2026-nonmarkov', title:'Reinforcement Learning with Function Approximation for Non-Markov Processes', authors:'Ali D. Kara', venue:'arXiv:2601.00151', year:'2026', category:'Kara — Supporting', priority:2},
  {id:'demirci-kara-yuksel-2024-sicon', title:'Average Cost Optimality of POMDPs: Contraction of Nonlinear Filters and Applications', authors:'S. Demirci, Ali D. Kara & Serdar Yüksel', venue:'SIAM Journal on Control and Optimization 62(6)', year:'2024', category:'Kara — Supporting', priority:2},
  {id:'demirci-kara-yuksel-2025-cdc', title:'Sensitivity of Filter Kernels and Robustness to Incorrect Transition and Measurement Kernel Perturbations', authors:'S. Demirci, Ali D. Kara & Serdar Yüksel', venue:'IEEE CDC', year:'2025', category:'Kara — Supporting', priority:2},
  {id:'demirci-kara-yuksel-2025-acc', title:'Wasserstein Regularity of Nonlinear Filters as Belief-MDPs', authors:'S. Demirci, Ali D. Kara & Serdar Yüksel', venue:'American Control Conference', year:'2025', category:'Kara — Supporting', priority:2},
  {id:'kara-bayraktar-yuksel-2025-jssc', title:'Near Optimal Approximations and Finite Memory Policies for POMDPs with Continuous Spaces', authors:'Ali D. Kara, Erhan Bayraktar & Serdar Yüksel', venue:'Journal of Systems Science and Complexity 38(1)', year:'2025', category:'Kara — Supporting', priority:2},
  {id:'bicer-kara-yuksel-2025', title:'Quantizer Design for Finite Model Approximations in Stochastic Control', authors:'Biçer, Ali D. Kara & Serdar Yüksel', venue:'arXiv:2510.04355', year:'2025', category:'Kara — Supporting', priority:2},

  // Bayraktar backdrop
  {id:'bayraktar-cosso-pham-2018', title:'Randomized Dynamic Programming Principle and Feynman–Kac Representation for Optimal Control of McKean–Vlasov Dynamics', authors:'Erhan Bayraktar, Andrea Cosso & Huyên Pham', venue:'Transactions of the AMS 370(3)', year:'2018', category:'Mean-Field Control — Background', priority:3},
  {id:'bayraktar-cecchin-chakraborty-2023', title:'Mean Field Control and Finite Agent Approximation for Regime-Switching Jump Diffusions', authors:'Erhan Bayraktar, Alekos Cecchin & Asaf Chakraborty', venue:'Applied Mathematics & Optimization 88(2)', year:'2023', category:'Mean-Field Control — Background', priority:3},
  {id:'bayraktar-zhang-2023', title:'Solvability of Infinite Horizon McKean–Vlasov FBSDEs', authors:'Erhan Bayraktar & Xin Zhang', venue:'Applied Mathematics & Optimization 87(1)', year:'2023', category:'Mean-Field Control — Background', priority:3},
  {id:'bayraktar-kara-2023-simods', title:'Approximate Q-Learning for Controlled Diffusion Processes and Its Near Optimality', authors:'Erhan Bayraktar & Ali D. Kara', venue:'SIAM Journal on Mathematics of Data Science 5(3)', year:'2023', category:'Mean-Field Control — Background', priority:3},

  // Vasconcelos
  {id:'vasconcelos-2022-l4dc', title:'Learning Distributed Channel Access Policies for Networked Estimation: Data-Driven Optimization in the Mean-Field Regime', authors:'Marcos M. Vasconcelos', venue:'L4DC / arXiv:2112.05837', year:'2022', category:'Vasconcelos — Committee', priority:1},
  {id:'vasconcelos-martins-2017-tac', title:'Optimal Estimation over the Collision Channel', authors:'Marcos M. Vasconcelos & Nuno C. Martins', venue:'IEEE Transactions on Automatic Control 62(1)', year:'2017', category:'Vasconcelos — Committee', priority:2},
  {id:'vasconcelos-martins-2019-tac', title:'Optimal Remote Estimation of Discrete Random Variables over the Collision Channel', authors:'Marcos M. Vasconcelos & Nuno C. Martins', venue:'IEEE Transactions on Automatic Control 64(4)', year:'2019', category:'Vasconcelos — Committee', priority:2},
  {id:'zhang-vasconcelos-cui-mitra-2022', title:'Distributed Remote Estimation over the Collision Channel With and Without Local Communication', authors:'Zhang, Marcos M. Vasconcelos, Cui & Mitra', venue:'IEEE Transactions on Control of Network Systems 9(1)', year:'2022', category:'Vasconcelos — Committee', priority:2},
  {id:'vasconcelos-mitra-2024', title:'Extremum Information Transfer over Networks for Remote Estimation and Distributed Learning', authors:'Marcos M. Vasconcelos & Urbashi Mitra', venue:'Frontiers in Complex Systems', year:'2024', category:'Vasconcelos — Committee', priority:2},
  {id:'zhang-vasconcelos-2025-tac', title:'Robust Remote Estimation over Shared Networks under DoS Attacks', authors:'Zhang & Marcos M. Vasconcelos', venue:'IEEE Transactions on Automatic Control 70(4)', year:'2025', category:'Vasconcelos — Committee', priority:2},

  // Filter stability
  {id:'mcdonald-yuksel-2020-dobrushin', title:"Exponential Filter Stability via Dobrushin's Coefficient", authors:'C. McDonald & Serdar Yüksel', venue:'Electronic Communications in Probability 25', year:'2020', category:'Filter Stability', priority:1},
  {id:'mcdonald-yuksel-controlled-filter', title:'Robustness to Incorrect Priors and Controlled Filter Stability in Partially Observed Stochastic Control', authors:'C. McDonald & Serdar Yüksel', venue:'SIAM Journal on Control and Optimization / arXiv:2110.03720', year:'2021+', category:'Filter Stability', priority:1},
  {id:'chigansky-liptser-vanhandel-2011', title:'Intrinsic Methods in Filter Stability', authors:'Pavel Chigansky, Robert Liptser & Ramon van Handel', venue:'Oxford Handbook of Nonlinear Filtering', year:'2011', category:'Filter Stability', priority:2},
  {id:'vanhandel-2009', title:'The Stability of Conditional Markov Processes and Markov Chains in Random Environments', authors:'Ramon van Handel', venue:'Annals of Probability 37(5)', year:'2009', category:'Filter Stability', priority:2},

  // Decentralized control & teams
  {id:'witsenhausen-1968', title:'A Counterexample in Stochastic Optimum Control', authors:'Hans S. Witsenhausen', venue:'SIAM Journal on Control 6(1)', year:'1968', category:'Decentralized Control & Teams', priority:2},
  {id:'nayyar-mahajan-teneketzis-2013', title:'Decentralized Stochastic Control with Partial History Sharing: A Common Information Approach', authors:'Ashutosh Nayyar, Aditya Mahajan & Demosthenis Teneketzis', venue:'IEEE Transactions on Automatic Control 58(7)', year:'2013', category:'Decentralized Control & Teams', priority:1},
  {id:'subramanian-sinha-seraj-mahajan-2022', title:'Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems', authors:'Subramanian, Sinha, Seraj & Mahajan', venue:'Journal of Machine Learning Research', year:'2022', category:'Decentralized Control & Teams', priority:1},
  {id:'sanjari-saldi-yuksel-2023-mor', title:'Optimality of Independently Randomized Symmetric Policies for Exchangeable Stochastic Teams with Infinitely Many Decision Makers', authors:'Sanjari, Naci Saldi & Serdar Yüksel', venue:'Mathematics of Operations Research 48(3)', year:'2023', category:'Decentralized Control & Teams', priority:1},
  {id:'sanjari-yuksel-2021-sicon', title:'Optimal Policies for Convex Symmetric Stochastic Dynamic Teams and their Mean-Field Limit', authors:'Sanjari & Serdar Yüksel', venue:'SIAM Journal on Control and Optimization 59(2)', year:'2021', category:'Decentralized Control & Teams', priority:2},
  {id:'sanjari-saldi-yuksel-2024', title:'Optimality of Symmetric Independent Policies under Decentralized Mean-Field Information Sharing', authors:'Sanjari, Naci Saldi & Serdar Yüksel', venue:'arXiv:2404.04957', year:'2024', category:'Decentralized Control & Teams', priority:2},
  {id:'yuksel-2020-universal-dp', title:'A Universal Dynamic Program and Refined Existence Results for Decentralized Stochastic Control', authors:'Serdar Yüksel', venue:'SIAM Journal on Control and Optimization 58(5)', year:'2020', category:'Decentralized Control & Teams', priority:2},

  // Partially observed mean-field
  {id:'saldi-basar-raginsky-2019', title:'Approximate Nash Equilibria in Partially Observed Stochastic Games with Mean-Field Interactions', authors:'Naci Saldi, Tamer Başar & Maxim Raginsky', venue:'Mathematics of Operations Research 44(3)', year:'2019', category:'Partially Observed Mean-Field', priority:1},
  {id:'saldi-basar-raginsky-2023-risk', title:'Partially Observed Discrete-Time Risk-Sensitive Mean Field Games', authors:'Naci Saldi, Tamer Başar & Maxim Raginsky', venue:'Dynamic Games and Applications 13', year:'2023', category:'Partially Observed Mean-Field', priority:2},
  {id:'motte-pham-2023-ejp', title:'Quantitative Propagation of Chaos for Mean Field MDP with Common Noise', authors:'Motte & Huyên Pham', venue:'Electronic Journal of Probability 28', year:'2023', category:'Partially Observed Mean-Field', priority:1},
  {id:'motte-pham-2022-aap', title:'Mean-Field MDPs with Common Noise and Open-Loop Controls', authors:'Motte & Huyên Pham', venue:'Annals of Applied Probability 32(2)', year:'2022', category:'Partially Observed Mean-Field', priority:2},
  {id:'bauerle-2023-mfg-mdp', title:'Mean Field Markov Decision Processes', authors:'Nicole Bäuerle', venue:'Applied Mathematics & Optimization 88(1)', year:'2023', category:'Partially Observed Mean-Field', priority:2},
  {id:'lacker-2017', title:'Limit Theory for Controlled McKean–Vlasov Dynamics', authors:'Daniel Lacker', venue:'SIAM Journal on Control and Optimization 55(3)', year:'2017', category:'Partially Observed Mean-Field', priority:2},

  // Non-Markov / infinite memory
  {id:'iosifescu-grigorescu-1990', title:'Dependence with Complete Connections and Its Applications', authors:'Marius Iosifescu & Ștefan Grigorescu', venue:'Cambridge monograph — selected research reading', year:'1990', category:'Non-Markov / Long Memory', priority:2},
  {id:'fernandez-maillard-2005', title:'Chains with Complete Connections: General Theory, Uniqueness, Loss of Memory and Mixing Properties', authors:'Roberto Fernández & Grégory Maillard', venue:'Journal of Statistical Physics', year:'2005', category:'Non-Markov / Long Memory', priority:1},
  {id:'comets-fernandez-ferrari-2002', title:'Processes with Long Memory: Regenerative Construction and Perfect Simulation', authors:'Comets, Fernández & Ferrari', venue:'Annals of Applied Probability 12(3)', year:'2002', category:'Non-Markov / Long Memory', priority:2},
  {id:'kalikow-1990', title:'Random Markov Processes and Uniform Martingales', authors:'Steven Kalikow', venue:'Israel Journal of Mathematics', year:'1990', category:'Non-Markov / Long Memory', priority:2},

  // Items cited in current bibliography where exact metadata can be filled later
  {id:'bib-hairer-8', title:'Hairer — bibliography item [8] (fill exact title)', authors:'Martin Hairer', venue:'Existing bibliography', year:'', category:'Existing Bibliography — Metadata to Complete', priority:3},
  {id:'bib-hairer-9', title:'Hairer — bibliography item [9] (fill exact title)', authors:'Martin Hairer', venue:'Existing bibliography', year:'', category:'Existing Bibliography — Metadata to Complete', priority:3},
  {id:'bib-yuksel-27', title:'Yüksel — SICON 55 (bibliography item [27]; fill exact title)', authors:'Serdar Yüksel', venue:'SIAM Journal on Control and Optimization 55', year:'2017', category:'Existing Bibliography — Metadata to Complete', priority:3},
  {id:'bib-borkar-3', title:'Borkar — SCL 2025 (bibliography item [3]; fill exact title)', authors:'Vivek S. Borkar', venue:'Systems & Control Letters', year:'2025', category:'Existing Bibliography — Metadata to Complete', priority:3},
  {id:'bib-chandak-4', title:'Chandak–Shah–Borkar–Dodhia — SCL 2024 (bibliography item [4]; fill exact title)', authors:'Chandak, Shah, Borkar & Dodhia', venue:'Systems & Control Letters', year:'2024', category:'Existing Bibliography — Metadata to Complete', priority:3},
  {id:'bib-dong-vanroy-zhou-5', title:'Dong–Van Roy–Zhou — JMLR 2022 (bibliography item [5]; fill exact title)', authors:'Dong, Van Roy & Zhou', venue:'Journal of Machine Learning Research', year:'2022', category:'Existing Bibliography — Metadata to Complete', priority:3}
];

const noteSchema = [
  {key:'objective', label:'Problem & objective', hint:'What problem is the paper solving? Why does it matter?'},
  {key:'setup', label:'Model, state & information structure', hint:'State/action spaces, observations, information structure, horizon, cost criterion.'},
  {key:'assumptions', label:'Assumptions', hint:'Write assumptions precisely. LaTeX is supported, e.g. $\delta(K) < 1$.'},
  {key:'results', label:'Main theorems / results', hint:'State the key theorem(s), rates, constants, and dependencies.'},
  {key:'proof', label:'Proof architecture / derivations', hint:'Key lemmas, contraction arguments, coupling, DPP, measurable selection, SA/ODE, etc.'},
  {key:'equations', label:'Important equations', hint:'Use display LaTeX, e.g. $$J_\beta^\pi(x)=\mathbb{E}_x^\pi\left[\sum_{t\ge0}\beta^t c(X_t,U_t)\right].$$'},
  {key:'questions', label:'Questions / unclear points', hint:'What do you need to verify, ask your advisor, or revisit?'},
  {key:'connection', label:'Connection to my research', hint:'How does this paper support, compete with, or differ from your non-Markov / finite-memory / POMDP / MFC work?'},
  {key:'citation', label:'Citation-ready notes & keywords', hint:'Short reusable literature-review sentences, theorem numbers, terminology, keywords.'},
  {key:'general', label:'General notes', hint:'Anything else worth retaining.'}
];

const state = loadState();
let selectedPaperId = null;
let previewTimer = null;

const el = id => document.getElementById(id);
const escapeHtml = str => (str || '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[ch]));

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === 'object') {
      return {
        notes: saved.notes || {},
        customPapers: Array.isArray(saved.customPapers) ? saved.customPapers : [],
        version: 1
      };
    }
  } catch (err) { console.warn('Could not load saved notebook', err); }
  return {notes:{}, customPapers:[], version:1};
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  el('saveStateText').textContent = `Saved locally · ${new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
}

function allPapers() { return [...seedPapers, ...state.customPapers]; }
function paperById(id) { return allPapers().find(p => p.id === id); }
function noteFor(id) {
  if (!state.notes[id]) state.notes[id] = {status:'not-started', progress:0, fields:{}, updatedAt:null};
  return state.notes[id];
}

function init() {
  populateCategoryFilter();
  renderPaperList();
  renderDashboard();
  buildEditors();
  bindEvents();
  typesetElements([el('heroEquation')]);
}

function populateCategoryFilter() {
  const categories = [...new Set(allPapers().map(p => p.category))].sort();
  el('categoryFilter').innerHTML = '<option value="all">All categories</option>' + categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
}

function statusLabel(status) {
  return ({'not-started':'Not started','skimming':'Skimming','reading':'Reading','read':'Read','reviewed':'Reviewed'})[status] || 'Not started';
}

function renderPaperList() {
  const query = el('searchInput').value.trim().toLowerCase();
  const cat = el('categoryFilter').value;
  const status = el('statusFilter').value;
  const filtered = allPapers().filter(p => {
    const hay = `${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase();
    const s = noteFor(p.id).status;
    return (!query || hay.includes(query)) && (cat === 'all' || p.category === cat) && (status === 'all' || s === status);
  });

  const grouped = filtered.reduce((acc,p) => { (acc[p.category] ||= []).push(p); return acc; }, {});
  el('paperList').innerHTML = Object.entries(grouped).map(([category,papers]) => `
    <div class="category-label">${escapeHtml(category)}</div>
    ${papers.sort((a,b) => a.priority-b.priority || a.title.localeCompare(b.title)).map(p => {
      const n = noteFor(p.id);
      return `<button class="paper-item ${selectedPaperId===p.id?'active':''}" data-paper-id="${p.id}">
        <span class="paper-item-title">${escapeHtml(p.title)}</span>
        <span class="paper-item-meta"><span><span class="status-dot ${n.status}"></span>${statusLabel(n.status)}</span><span>${n.progress || 0}%</span></span>
      </button>`;
    }).join('')}
  `).join('') || '<p class="library-summary">No papers match these filters.</p>';

  const completed = allPapers().filter(p => ['read','reviewed'].includes(noteFor(p.id).status)).length;
  el('librarySummary').textContent = `${filtered.length} shown · ${completed}/${allPapers().length} read or reviewed`;
}

function renderDashboard() {
  const papers = allPapers();
  const notes = papers.map(p => noteFor(p.id));
  const read = notes.filter(n => ['read','reviewed'].includes(n.status)).length;
  const active = notes.filter(n => ['reading','skimming'].includes(n.status)).length;
  const avg = papers.length ? Math.round(notes.reduce((s,n) => s + Number(n.progress || 0), 0) / papers.length) : 0;
  const withNotes = notes.filter(n => Object.values(n.fields || {}).some(v => (v || '').trim())).length;

  el('statsGrid').innerHTML = [
    [papers.length,'Papers in library'], [read,'Read / reviewed'], [active,'Currently active'], [`${avg}%`,'Overall progress'], [withNotes,'Papers with notes']
  ].slice(0,4).map(([v,l]) => `<div class="stat-card"><span class="stat-value">${v}</span><span class="stat-label">${l}</span></div>`).join('');

  const recommendedIds = ['kara-yuksel-2023-mor','kara-yuksel-2024-cdc-survey','mcdonald-yuksel-controlled-filter','vasconcelos-2022-l4dc','sanjari-saldi-yuksel-2023-mor','motte-pham-2023-ejp'];
  const queue = recommendedIds.map(paperById).filter(Boolean).filter(p => !['read','reviewed'].includes(noteFor(p.id).status));
  el('priorityQueue').innerHTML = (queue.length ? queue : recommendedIds.map(paperById).filter(Boolean)).map((p,i) => `
    <div class="priority-row"><span class="priority-number">${i+1}</span><div><button data-open-paper="${p.id}">${escapeHtml(p.title)}</button><br><small>${escapeHtml(p.authors)} · ${escapeHtml(p.year)}</small></div><span class="pill subtle">P${p.priority}</span></div>
  `).join('');
}

function buildEditors() {
  el('noteEditors').innerHTML = noteSchema.map(item => `
    <section class="note-card">
      <div class="note-card-header"><h4>${escapeHtml(item.label)}</h4><small>autosaved · LaTeX enabled</small></div>
      <textarea data-note-key="${item.key}" placeholder="${escapeHtml(item.hint)}" spellcheck="true"></textarea>
    </section>
  `).join('');
}

function bindEvents() {
  el('paperList').addEventListener('click', e => {
    const btn = e.target.closest('[data-paper-id]');
    if (btn) openPaper(btn.dataset.paperId);
  });
  el('priorityQueue').addEventListener('click', e => {
    const btn = e.target.closest('[data-open-paper]');
    if (btn) openPaper(btn.dataset.openPaper);
  });
  ['searchInput','categoryFilter','statusFilter'].forEach(id => el(id).addEventListener(id==='searchInput'?'input':'change', renderPaperList));

  el('noteEditors').addEventListener('input', e => {
    if (!selectedPaperId || e.target.tagName !== 'TEXTAREA') return;
    const n = noteFor(selectedPaperId);
    n.fields[e.target.dataset.noteKey] = e.target.value;
    n.updatedAt = new Date().toISOString();
    saveState();
    schedulePreview();
    renderPaperList();
    renderDashboard();
  });

  el('paperStatus').addEventListener('change', e => {
    if (!selectedPaperId) return;
    const n = noteFor(selectedPaperId);
    n.status = e.target.value;
    if (n.status === 'read' && n.progress < 100) n.progress = 100;
    if (n.status === 'reviewed') n.progress = 100;
    el('paperProgress').value = n.progress;
    el('progressOutput').textContent = `${n.progress}%`;
    n.updatedAt = new Date().toISOString();
    saveState(); renderPaperList(); renderDashboard();
  });

  el('paperProgress').addEventListener('input', e => {
    if (!selectedPaperId) return;
    const n = noteFor(selectedPaperId);
    n.progress = Number(e.target.value);
    if (n.progress === 100 && !['read','reviewed'].includes(n.status)) n.status = 'read';
    if (n.progress > 0 && n.status === 'not-started') n.status = 'reading';
    el('paperStatus').value = n.status;
    el('progressOutput').textContent = `${n.progress}%`;
    n.updatedAt = new Date().toISOString();
    saveState(); renderPaperList(); renderDashboard();
  });

  el('paperPdfBtn').addEventListener('click', () => selectedPaperId && printPapers([selectedPaperId], false));
  el('exportAllBtn').addEventListener('click', () => printPapers(allPapers().map(p=>p.id), true));
  el('backupBtn').addEventListener('click', exportBackup);
  el('importInput').addEventListener('change', importBackup);

  el('addPaperBtn').addEventListener('click', () => el('addPaperDialog').showModal());
  el('cancelDialogBtn').addEventListener('click', () => el('addPaperDialog').close());
  el('addPaperForm').addEventListener('submit', addCustomPaper);
  el('deleteCustomBtn').addEventListener('click', deleteSelectedCustomPaper);
}

function openPaper(id) {
  const p = paperById(id); if (!p) return;
  selectedPaperId = id;
  const n = noteFor(id);
  el('dashboardView').classList.remove('active-view');
  el('paperView').classList.add('active-view');
  el('viewTitle').textContent = 'Paper notes';
  el('paperCategory').textContent = p.category;
  el('paperPriority').textContent = `Priority ${p.priority}`;
  el('paperTitle').textContent = p.title;
  el('paperAuthors').textContent = p.authors || 'Authors not entered';
  el('paperMeta').textContent = [p.venue,p.year].filter(Boolean).join(' · ');
  el('paperStatus').value = n.status;
  el('paperProgress').value = n.progress || 0;
  el('progressOutput').textContent = `${n.progress || 0}%`;
  el('deleteCustomBtn').hidden = !p.custom;
  document.querySelectorAll('[data-note-key]').forEach(t => t.value = n.fields?.[t.dataset.noteKey] || '');
  renderPaperList();
  renderPreview();
  window.scrollTo({top:0, behavior:'smooth'});
}

function schedulePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(renderPreview, 180);
}

function renderPreview() {
  if (!selectedPaperId) return;
  const n = noteFor(selectedPaperId);
  const sections = noteSchema.filter(s => (n.fields?.[s.key] || '').trim()).map(s => `
    <section class="preview-section"><h4>${escapeHtml(s.label)}</h4>${simpleMarkup(n.fields[s.key])}</section>
  `).join('');
  el('livePreview').innerHTML = sections || '<p class="muted">Start typing in a note field. Your LaTeX will render here.</p>';
  typesetElements([el('livePreview')]);
}

function simpleMarkup(text) {
  const safe = escapeHtml(text).replace(/\r\n/g,'\n');
  const lines = safe.split('\n');
  let html = '';
  let inList = false;
  let mathMode = null;
  let mathLines = [];

  const closeList = () => {
    if (inList) { html += '</ul>'; inList = false; }
  };

  const flushMath = () => {
    if (!mathMode) return;
    const [open, close] = mathMode === '$$' ? ['$$','$$'] : ['\\[','\\]'];
    html += `<div class="math-block">${open}${mathLines.join('\n')}${close}</div>`;
    mathMode = null;
    mathLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (mathMode) {
      const closing = mathMode === '$$' ? '$$' : '\\]';
      if (trimmed.endsWith(closing)) {
        mathLines.push(trimmed.slice(0, -closing.length));
        flushMath();
      } else {
        mathLines.push(line);
      }
      continue;
    }

    if (trimmed.startsWith('$$')) {
      closeList();
      const rest = trimmed.slice(2);
      if (rest.endsWith('$$') && rest.length >= 2) {
        html += `<div class="math-block">$$${rest.slice(0,-2)}$$</div>`;
      } else {
        mathMode = '$$';
        mathLines = [rest];
      }
      continue;
    }

    if (trimmed.startsWith('\\[')) {
      closeList();
      const rest = trimmed.slice(2);
      if (rest.endsWith('\\]')) {
        html += `<div class="math-block">\\[${rest.slice(0,-2)}\\]</div>`;
      } else {
        mathMode = '\\[';
        mathLines = [rest];
      }
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${inlineMarkup(trimmed.replace(/^[-*]\s+/,''))}</li>`;
    } else {
      closeList();
      if (!trimmed) html += '<div class="spacer"></div>';
      else if (/^###\s+/.test(trimmed)) html += `<h5>${inlineMarkup(trimmed.replace(/^###\s+/,''))}</h5>`;
      else html += `<p>${inlineMarkup(line)}</p>`;
    }
  }

  closeList();
  if (mathMode) flushMath();
  return html;
}

function inlineMarkup(safeLine) {
  return safeLine
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/`([^`]+)`/g,'<code>$1</code>');
}

function typesetElements(elements) {
  const attempt = () => {
    if (window.MathJax?.typesetPromise) {
      try { window.MathJax.typesetClear?.(elements); } catch (_) {}
      window.MathJax.typesetPromise(elements).catch(err => console.warn('MathJax render issue', err));
    } else setTimeout(attempt, 250);
  };
  attempt();
}

function printPapers(ids, includeCover) {
  const papers = ids.map(paperById).filter(Boolean).filter(p => {
    if (!includeCover) return true;
    const n = noteFor(p.id);
    return Object.values(n.fields || {}).some(v => (v || '').trim()) || n.status !== 'not-started';
  });

  if (!papers.length) {
    alert('There are no saved reading notes to export yet.');
    return;
  }

  const cover = includeCover ? `
    <section class="print-cover">
      <h1>Research Reading Notebook</h1>
      <p>Mathematical research notes · ${new Date().toLocaleDateString()}</p>
      <p>${papers.length} paper${papers.length===1?'':'s'} included.</p>
    </section>` : '';

  el('printArea').innerHTML = `<div class="print-document">${cover}${papers.map(p => {
    const n = noteFor(p.id);
    const sections = noteSchema.filter(s => (n.fields?.[s.key] || '').trim()).map(s => `
      <section class="print-section"><h3>${escapeHtml(s.label)}</h3><div class="print-body">${simpleMarkup(n.fields[s.key])}</div></section>
    `).join('') || '<p>No detailed notes entered yet.</p>';
    return `<article class="print-paper">
      <h2>${escapeHtml(p.title)}</h2>
      <div class="print-meta">${escapeHtml(p.authors || '')}${p.venue ? ' · '+escapeHtml(p.venue):''}${p.year ? ' · '+escapeHtml(p.year):''}</div>
      <div class="print-progress">Status: ${statusLabel(n.status)} · Progress: ${n.progress || 0}%${n.updatedAt ? ' · Last updated: '+new Date(n.updatedAt).toLocaleString():''}</div>
      ${sections}
    </article>`;
  }).join('')}</div>`;

  typesetElements([el('printArea')]);
  setTimeout(() => window.print(), 500);
}

function exportBackup() {
  const payload = {
    app:'Research Reading Notebook',
    version:1,
    exportedAt:new Date().toISOString(),
    customPapers:state.customPapers,
    notes:state.notes
  };
  const blob = new Blob([JSON.stringify(payload,null,2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `research-reading-notebook-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importBackup(event) {
  const file = event.target.files?.[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || typeof data.notes !== 'object') throw new Error('Invalid backup');
      if (!confirm('Importing will merge the backup with your current notebook. Continue?')) return;
      state.notes = {...state.notes, ...data.notes};
      if (Array.isArray(data.customPapers)) {
        const map = new Map(state.customPapers.map(p => [p.id,p]));
        data.customPapers.forEach(p => map.set(p.id,p));
        state.customPapers = [...map.values()];
      }
      saveState(); populateCategoryFilter(); renderPaperList(); renderDashboard();
      if (selectedPaperId) openPaper(selectedPaperId);
      alert('Backup imported successfully.');
    } catch (err) { alert('Could not import this JSON backup.'); }
    event.target.value = '';
  };
  reader.readAsText(file);
}

function addCustomPaper(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const title = String(data.get('title') || '').trim();
  if (!title) return;
  const id = `custom-${Date.now()}`;
  const paper = {
    id, title,
    authors:String(data.get('authors') || '').trim(),
    year:String(data.get('year') || '').trim(),
    venue:String(data.get('venue') || '').trim(),
    category:String(data.get('category') || '').trim() || 'Custom reading',
    priority:2,
    custom:true
  };
  state.customPapers.push(paper);
  saveState();
  event.target.reset();
  el('addPaperDialog').close();
  populateCategoryFilter(); renderPaperList(); renderDashboard(); openPaper(id);
}

function deleteSelectedCustomPaper() {
  const p = paperById(selectedPaperId);
  if (!p?.custom) return;
  if (!confirm(`Delete "${p.title}" and its saved notes?`)) return;
  state.customPapers = state.customPapers.filter(x => x.id !== p.id);
  delete state.notes[p.id];
  selectedPaperId = null;
  saveState(); populateCategoryFilter(); renderPaperList(); renderDashboard();
  el('paperView').classList.remove('active-view');
  el('dashboardView').classList.add('active-view');
  el('viewTitle').textContent = 'Dashboard';
}

init();
