const gallery = document.querySelector('#projects');
const dialog = document.querySelector('#case-study');
const caseContent = document.querySelector('#case-content');
const dropZone = document.querySelector('#card-drop');
const cards = document.querySelectorAll('.specimen');

let opener = null;

function projectArt(project) {
  return `<div class="project-art art-${project.id}" aria-hidden="true">${project.visual}</div>`;
}

function stackList(project) {
  const items = project.stack.map(tool => `<li>${tool}</li>`).join('');
  return `<ul class="tags" aria-label="Technologies">${items}</ul>`;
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
  </article>
`).join('');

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

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function openCase(link) {
  opener = link;
  const hash = `#${link.dataset.project}`;

  if (location.hash !== hash) {
    history.pushState(null, '', hash);
  }

  showCase();
}

document.addEventListener('click', event => {
  if (event.target === dialog) {
    dialog.close();
    return;
  }

  const link = event.target.closest('[data-project]');
  if (!link || event.defaultPrevented) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  openCase(link);
});

dialog.querySelector('.close').addEventListener('click', () => {
  dialog.close();
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;

  if (projects.some(project => `#${project.id}` === location.hash)) {
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  }

  const previousOpener = opener;
  opener = null;
  previousOpener?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', showCase);
showCase();

function isOverDropZone(event) {
  const box = dropZone.getBoundingClientRect();

  return event.clientX >= box.left
    && event.clientX <= box.right
    && event.clientY >= box.top
    && event.clientY <= box.bottom;
}

for (const card of cards) {
  let drag = null;
  let suppressClick = false;

  card.draggable = false;
  card.addEventListener('dragstart', event => event.preventDefault());

  card.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    card.setPointerCapture(event.pointerId);
  });

  card.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;

    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) {
      drag.moved = true;
    }

    dropZone.classList.toggle('ready', drag.moved && isOverDropZone(event));
  });

  card.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;

    const moved = drag.moved
      || Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6;
    const dropped = moved && isOverDropZone(event);

    drag = null;
    dropZone.classList.remove('ready');
    suppressClick = moved;

    if (dropped) openCase(card);
  });

  card.addEventListener('lostpointercapture', () => {
    drag = null;
    dropZone.classList.remove('ready');
  });

  card.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;

    suppressClick = false;
    event.preventDefault();
  });
}