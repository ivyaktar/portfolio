const projects = [
  {
    id: 'thesismate', type: 'Full-stack engineering', title: 'ThesisMate',
    summary: 'A report submission workflow for thesis, project, and internship deliverables.',
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    context: 'Thesis, project, and internship submissions follow different phases and deadlines. The workflow needed to handle late policies, extensions, and required deliverables while keeping a history of revisions.',
    role: 'I built the report submission module as part of a four-person team.',
    process: 'I implemented submission windows and deliverable checklists, validated PDF file contents, and used SHA-256 hashes and version history to track uploads. I also enforced the required Turnitin similarity report and AI report, with a maximum permitted similarity of 15%.',
    result: 'The module rejects uploads outside open windows and retains the report history. I backed the submission rules with 70 unit tests.',
    visual: '<div class="mini doc"><span>ThesisMate</span><strong>Report submission</strong><div>01 &nbsp; Submission window <b>Open</b></div><div>02 &nbsp; PDF validation</div><div>03 &nbsp; Version history</div></div>'
  },
  {
    id: 'classification', type: 'Applied machine learning', title: 'Phishing Email Classification',
    summary: 'A phishing classifier paired with retrieval of similar emails.',
    stack: ['Python', 'BERT', 'FAISS'],
    context: 'I explored phishing detection on a public Kaggle dataset. Removing duplicates and placeholder rows left 17,521 emails for the experiment.',
    role: 'I built the classifier, added a retrieval component, and audited near-duplicate overlap between training and test emails.',
    process: 'I trained a BERT-based model with multi-head attention, a 1D CNN, and a bidirectional GRU using AdamW. The retrieval component used BGE embeddings and FAISS to find the five most similar emails, with logistic-regression fusion.',
    result: 'The classifier reached 98.97% test accuracy and 98.48% F1 on a stratified 70/15/15 split of the cleaned dataset.',
    visual: '<div class="mini lab"><span>Held-out test set</span><strong>98.48% <small>F1</small></strong><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>17,521 emails after cleaning</span></div>'
  },
  {
    id: 'garage', type: 'Full-stack engineering', title: 'Garage Management System',
    summary: 'A garage operations platform with a budget-aware car builder.',
    stack: ['PHP', 'MySQL', 'LAMP'],
    context: 'The platform brings vehicle tracking, service bookings, billing, and inventory together. It also gives customers a way to bid on vehicles and configure custom builds.',
    role: 'I built the full-stack platform and designed the auction and car-builder modules.',
    process: 'I used a knapsack algorithm to select a combination of components within a single budget. I integrated that feature alongside the auction and workflows for day-to-day garage operations.',
    result: 'Users can manage garage operations, bid on vehicles, and configure a car build around a fixed budget.',
    visual: '<div class="mini console"><span>Garage / Components</span><strong>Build within budget</strong><div class="parts"><i></i><i></i><i></i></div><span>Inventory &nbsp; / &nbsp; Bookings &nbsp; / &nbsp; Billing</span></div>'
  },
  {
    id: 'solar', type: 'Computer graphics', title: 'Solar System & Probe Firing Game',
    summary: 'A real-time 3D simulation with orbital controls and a built-in mini-game.',
    stack: ['Python', 'OpenGL', 'PyOpenGL'],
    context: 'I built an interactive solar system to explore real-time rendering, hierarchical transformations, and game logic.',
    role: 'I implemented the orbital simulation, gravity effects, and probe-firing mini-game.',
    process: 'Nested matrix transformations drive the Moon’s orbit, planet rotation, and Saturn’s rings. I added an asteroid belt and a comet affected by a black hole. The mini-game uses homing behavior and axis-aligned collision detection.',
    result: 'The simulation supports eight independently orbiting planets, pause and resume, speed control up to 5×, a dedicated black-hole camera, and a mini-game with scoring and lives.',
    visual: '<div class="orbit"><i></i><i></i><i></i><i></i><b></b></div>'
  }
];
