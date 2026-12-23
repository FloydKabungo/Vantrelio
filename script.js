'use strict';

const dialog = document.querySelector('#site-dialog');
const dialogContent = document.querySelector('#dialog-content');
const menuButton = document.querySelector('.mobile-toggle');
const navigation = document.querySelector('#navigation');
const navLinks = [...document.querySelectorAll('.nav-link')];
let currentStep = 0;
let lastTrigger = null;

const steps = [
  { title: 'Add your client', label: 'Client', icon: 'users', description: 'Keep contact details and business information together, so you can find the right client whenever you need them.', example: 'Example: Add a website design client.' },
  { title: 'Create a quote', label: 'Quote', icon: 'file', description: 'Set a price, add your services and send a professional quote to your client.', example: 'Example: Website redesign · R5,000' },
  { title: 'Manage the work', label: 'Project', icon: 'folder', description: 'Turn accepted work into a project, organise the tasks and keep deadlines in view.', example: 'Example: Design, development and final review.' },
  { title: 'Send an invoice', label: 'Invoice', icon: 'file', description: 'Create an invoice from the work and keep track of what has been paid and what is still outstanding.', example: 'Example: Invoice total · R5,000' },
  { title: 'Track your money', label: 'Money', icon: 'check-circle', description: 'Record the payment and your expenses to get a clear picture of your business cash flow.', example: 'Example: R5,000 received · Payment recorded.' }
];

function setMenu(isOpen) {
  navigation.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.querySelector('use').setAttribute('href', isOpen ? '#i-close' : '#i-menu');
}

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
navigation.querySelector('.nav-actions a[href="#pricing"]').addEventListener('click', () => setMenu(false));
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(item => {
    const active = item === link;
    item.classList.toggle('active', active);
    active ? item.setAttribute('aria-current', 'location') : item.removeAttribute('aria-current');
  });
  setMenu(false);
}));
function syncNavToHash() {
  const hash = location.hash || '#home';
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === hash;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', syncNavToHash);
syncNavToHash();
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

function renderDemo() {
  const step = steps[currentStep];
  const tabs = dialogContent.querySelector('.demo-tabs');
  tabs.replaceChildren(...steps.map((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'demo-tab';
    button.textContent = item.label;
    button.setAttribute('aria-pressed', String(currentStep === index));
    button.addEventListener('click', () => {
      currentStep = index;
      renderDemo();
      tabs.children[index].focus();
    });
    return button;
  }));
  // The step data above is hard-coded and never includes form inputs.
  dialogContent.querySelector('.demo-panel').innerHTML = `
    <svg class="icon" aria-hidden="true"><use href="#i-${step.icon}"/></svg>
    <h3>${step.title}</h3>
    <p>${step.description}</p>
    <div class="demo-example">${step.example}</div>
  `;
  const prev = dialogContent.querySelector('.demo-prev');
  const next = dialogContent.querySelector('.demo-next');
  prev.disabled = currentStep === 0;
  next.innerHTML = currentStep === steps.length - 1
    ? 'Get started <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>'
    : 'Next step <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
}

const signupPlans = {
  'free': { label: 'Free plan · R0/month', title: 'Get started for free.', description: 'One user, up to three clients, and three quotes or invoices combined each month. No payment required.' },
  'starter-trial': { label: 'Starter · 14-day free trial', title: 'Explore Starter for 14 days.', description: 'Get full Starter access during your free trial. Afterwards, choose a paid plan or use the limited Free plan. No automatic charge.' },
  'professional': { label: 'Professional · R299/month', title: 'Get more with Professional.', description: 'Up to five users, recurring invoices, automated reminders, custom invoice branding and advanced reports. This is a subscription preview; no payment will be taken.' }
};

function openDialog(type, step = 0, plan = 'starter-trial') {
  const template = document.querySelector('#' + type + '-template');
  if (!template) return;
  if (!dialog.open) {
    lastTrigger = navigation.contains(document.activeElement) && window.matchMedia('(max-width: 900px)').matches
      ? menuButton : document.activeElement;
  }
  dialogContent.replaceChildren(template.content.cloneNode(true));
  dialogContent.querySelector("h2").id = "dialog-title";
  if (type === 'demo') {
    currentStep = Math.min(Math.max(step, 0), steps.length - 1);
    renderDemo();
    dialogContent.querySelector('.demo-prev').addEventListener('click', () => {
      if (currentStep > 0) currentStep--;
      renderDemo();
    });
    dialogContent.querySelector('.demo-next').addEventListener('click', () => {
      if (currentStep === steps.length - 1) openDialog('trial');
      else { currentStep++; renderDemo(); }
    });
  }
  if (type === 'trial') {
    const selectedPlan = signupPlans[plan] || signupPlans['starter-trial'];
    dialogContent.querySelector('#signup-plan-label').textContent = selectedPlan.label;
    dialogContent.querySelector('#dialog-title').textContent = selectedPlan.title;
    dialogContent.querySelector('#signup-description').textContent = selectedPlan.description;
    dialogContent.querySelector('#trial-form').addEventListener('submit', event => {
      event.preventDefault();
      dialogContent.innerHTML = `
        <img class="dialog-mark" src="assets/vantrelio-logo.svg" alt="" aria-hidden="true" width="49" height="46">
        <h2 id="dialog-title">Preview complete.</h2>
        <p class="dialog-description">This is how the first registration step will look. Nothing has been sent or stored, and no account has been created.</p>
        <button class="button button-primary" type="button" data-close-dialog>Back to Vantrelio</button>
      `;
      dialogContent.querySelector('[data-close-dialog]').focus();
    });
  }
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden';
  setMenu(false);
  dialog.querySelector('.dialog-close').focus();
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-dialog]');
  const step = event.target.closest('[data-step]');
  if (trigger) openDialog(trigger.dataset.dialog, 0, trigger.dataset.plan || 'starter-trial');
  if (step) openDialog('demo', Number(step.dataset.step));
  if (event.target.closest('.dialog-close, [data-close-dialog]')) dialog.close();
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  dialogContent.replaceChildren();
  if (lastTrigger?.isConnected) lastTrigger.focus();
  lastTrigger = null;
});

document.querySelector('#year').textContent = new Date().getFullYear();


/* Autoplay only when motion is welcome. The button always reflects actual playback. */
const heroVideo = document.querySelector('#hero-video');
const videoToggle = document.querySelector('#video-toggle');
if (heroVideo && videoToggle) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  heroVideo.muted = true;
  heroVideo.defaultMuted = true;

  function reflectPlayback() {
    const playing = !heroVideo.paused && !heroVideo.ended;
    const label = playing ? 'Pause product preview' : 'Play product preview';
    videoToggle.classList.toggle('is-playing', playing);
    videoToggle.setAttribute('aria-label', label);
    videoToggle.title = label;
  }

  function playVideo() {
    heroVideo.play().catch(reflectPlayback);
  }

  videoToggle.hidden = false;
  reflectPlayback();
  heroVideo.addEventListener('play', reflectPlayback);
  heroVideo.addEventListener('pause', reflectPlayback);
  heroVideo.addEventListener('ended', reflectPlayback);
  heroVideo.addEventListener('error', () => { videoToggle.hidden = true; });
  videoToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      userPaused = false;
      playVideo();
    } else {
      userPaused = true;
      heroVideo.pause();
    }
  });

  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) heroVideo.pause();
    else if (!userPaused) playVideo();
  });
  if (!motionPreference.matches) playVideo();
}
