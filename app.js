const gallery = document.querySelector('#projects');
const dialog = document.querySelector('#case-study');
const caseContent = document.querySelector('#case-content');
const dropZone = document.querySelector('#card-drop');
const cards = [...document.querySelectorAll('.specimen')];
const projectDragType = 'application/x-portfolio-project';
let opener = null;

function projectArt(project) {
  return `<div class="project-art art-${project.id}" aria-hidden="true">${project.visual}</div>`;
}

function stackList(project) {
  return `<ul class="tags" aria-label="Technologies">${project.stack.map(tool => `<li>${tool}</li>`).join('')}</ul>`;
}

gallery.innerHTML = projects.map(project => `
  <article class="project">
    <a class="project-link" href="#${project.id}" data-project="${project.id}">
      ${projectArt(project)}
      <div class="project-info">
        <p class="eyebrow">${project.type}</p>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <span class="read">Read case study</span>
      </div>
    </a>
    ${stackList(project)}
  </article>`).join('');

function showCase() {
  const project = projects.find(item => `#${item.id}` === location.hash);

  if (!project) {
    if (dialog.open) dialog.close();
    return;
  }

  caseContent.innerHTML = `
    ${projectArt(project)}
    <p class="caption">Project illustration</p>
    <p class="eyebrow">${project.type}</p>
    <h2 id="case-title">${project.title}</h2>
    <p class="case-summary">${project.summary}</p>
    ${stackList(project)}
    <dl class="case-details">
      <div><dt>Context</dt><dd>${project.context}</dd></div>
      <div><dt>My contribution</dt><dd>${project.role}</dd></div>
      <div><dt>Implementation</dt><dd>${project.process}</dd></div>
      <div><dt>Outcome</dt><dd>${project.result}</dd></div>
    </dl>`;

  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-project]');
  if (link) opener = link;
  if (event.target === dialog) dialog.close();
});

dialog.querySelector('.close').addEventListener('click', () => {
  dialog.close();
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;

  if (projects.some(item => `#${item.id}` === location.hash)) {
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  }

  const previousOpener = opener;
  opener = null;
  previousOpener?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', showCase);
showCase();

for (const card of cards) {
  card.addEventListener('dragstart', event => {
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData(projectDragType, card.dataset.project);
    event.dataTransfer.setData('text/plain', card.dataset.project);
  });

  card.addEventListener('dragend', () => {
    dropZone.classList.remove('ready');
  });
}

dropZone.addEventListener('dragover', event => {
  if (!event.dataTransfer.types.includes(projectDragType)) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
  dropZone.classList.add('ready');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('ready');
});

dropZone.addEventListener('drop', event => {
  dropZone.classList.remove('ready');

  if (!event.dataTransfer.types.includes(projectDragType)) return;
  event.preventDefault();

  const projectId = event.dataTransfer.getData(projectDragType);
  const card = cards.find(item => item.dataset.project === projectId);
  if (!card) return;

  opener = card;
  const hash = `#${projectId}`;

  if (location.hash !== hash) {
    history.pushState(null, '', hash);
  }

  showCase();
});