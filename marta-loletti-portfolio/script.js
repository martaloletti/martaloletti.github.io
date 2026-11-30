const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  mainNav.classList.toggle('open', !open);
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle?.setAttribute('aria-expanded', 'false');
}));

// Subtle reveal on scroll; content remains visible when reduced motion is enabled.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

// Filter the selected-work cards.
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectCards.forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
}));

// Project details are stored here so copy can be updated without changing layout.
const projectDetails = {
  geo2: {
    label: 'RESEARCH · MATERIALS SCIENCE',
    title: 'Thermal transport in rutile GeO2',
    description: 'This project investigates the microscopic origin of temperature-dependent anisotropic heat transport in ultrawide-bandgap rutile GeO2. The published work combines temperature-dependent thermal measurements with first-principles phonon-transport calculations. Marta is a co-first author.',
    tags: ['Thermal conductivity', 'Phonons', 'Anisotropy', 'First-principles calculations'],
    url: 'https://doi.org/10.1002/adfm.76723'
  },
  tmd: {
    label: 'RESEARCH · TWO-DIMENSIONAL MATERIALS',
    title: 'Higher-order anharmonicity in TMDs',
    description: 'A computational study of higher-order anharmonicity and polymorphism in the lattice thermal conductivity of transition metal dichalcogenides. The work examines how four-phonon processes affect thermal conductivity in different structural phases. A preprint is available on arXiv.',
    tags: ['TMDs', 'Four-phonon scattering', 'Anharmonicity', 'Polymorphism'],
    url: 'https://arxiv.org/abs/2609.17270'
  },
  superlattices: {
    label: 'RESEARCH · COMPUTATIONAL MODELLING',
    title: 'Engineering heat flow in superlattices',
    description: 'An ongoing research direction exploring how periodic layering, interfaces and material composition influence thermal transport in semiconductor superlattices and heterostructures. The project includes GaAs/AlAs systems and the exploration of machine-learning interatomic potentials for atomistic simulations.',
    tags: ['GaAs/AlAs', 'Superlattices', 'MACE', 'Molecular dynamics'],
    url: ''
  },
  jphd: {
    label: 'LEADERSHIP · EVENT COORDINATION',
    title: 'JPhD 2026 — Scientific Meeting',
    description: 'One of the main coordinators of the 10th Scientific Meeting of PhD Students, held in November 2026. The role included invited-speaker coordination, scientific-session planning, event logistics and communication across participating research institutions. Event photographs will be added to this section later.',
    tags: ['Main coordination role', 'Speaker coordination', 'Event logistics', 'Communication'],
    url: ''
  }
};
const dialog = document.getElementById('project-dialog');
const closeDialog = document.querySelector('.dialog-close');
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
  const data = projectDetails[button.dataset.project]; if (!data || !dialog) return;
  document.getElementById('dialog-label').textContent = data.label;
  document.getElementById('dialog-title').textContent = data.title;
  document.getElementById('dialog-description').textContent = data.description;
  const meta = document.getElementById('dialog-meta'); meta.replaceChildren(...data.tags.map(tag => { const span = document.createElement('span'); span.textContent = tag; return span; }));
  const link = document.getElementById('dialog-link');
  if (data.url) { link.href = data.url; link.hidden = false; } else { link.hidden = true; link.removeAttribute('href'); }
  dialog.showModal();
}));
closeDialog?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog?.open) dialog.close(); });
document.getElementById('year').textContent = new Date().getFullYear();
