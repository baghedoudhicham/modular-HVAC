import { routes } from '../lib/content.js';
import { icon } from '../lib/visuals.js';

// Prefix links created after load when hosted as a GitHub Pages project site.
const pagePrefix = location.pathname.startsWith('/modular-HVAC/') ? '/modular-HVAC' : '';
const localRoute = path => pagePrefix && path.startsWith('/') && !path.startsWith(pagePrefix + '/') ? pagePrefix + path : path;

// Mobile menu can be closed by the trigger, Escape, or by following a link.
const menuBtn = document.querySelector('.mobile-toggle');
const menu = document.getElementById('mobile-menu');
function closeMenu() {
  if (!menu || !menuBtn) return;
  menu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Open navigation');
  menuBtn.innerHTML = icon('menu', 23);
}
menuBtn?.addEventListener('click', () => {
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  if (isOpen) closeMenu();
  else {
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close navigation');
    menuBtn.innerHTML = icon('close', 23);
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu && !menu.hidden) {
    closeMenu();
    menuBtn?.focus();
  }
});
menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// The house is a conceptual illustration, never a live instrument reading.
document.querySelectorAll('.house-widget').forEach(widget => {
  widget.querySelectorAll('[data-mode-set]').forEach(btn => btn.addEventListener('click', () => {
    const mode = btn.dataset.modeSet;
    widget.dataset.mode = mode;
    widget.querySelectorAll('[data-mode-set]').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    const label = widget.querySelector('.house-mode-label');
    if (label) label.textContent = `${mode.toUpperCase()} / ILLUSTRATION`;
  }));
});

// Authored routes connect information and a preselected demo request, not diagnosis.
document.querySelectorAll('[data-comfort]').forEach(button => button.addEventListener('click', () => {
  const panel = button.closest('.selector-interface')?.querySelector('.selector-outcome');
  const route = routes[button.dataset.comfort];
  if (!panel || !route) return;
  document.querySelectorAll('[data-comfort]').forEach(b => {
    const selected = b === button;
    b.classList.toggle('selected', selected);
    b.setAttribute('aria-pressed', String(selected));
  });
  // The illustration mirrors the selected concern; it is not a reading.
  const interfaceElement = button.closest('.selector-interface');
  if (interfaceElement) interfaceElement.dataset.comfortState = button.dataset.comfort;
  panel.querySelector('.outcome-title').textContent = route.title;
  panel.querySelector('.outcome-body').textContent = route.explanation;
  const info = panel.querySelector('.outcome-link');
  info.querySelector('.outcome-link-label').textContent = route.link;
  info.href = localRoute(route.href);
  panel.querySelector('.outcome-request').href = localRoute(route.contactHref);
}));

// No coverage data has been approved. Do not infer whether a ZIP is served.
const zipForm = document.getElementById('area-check');
const areaButton = zipForm?.querySelector('[data-area-check]');
if (areaButton) areaButton.disabled = false;
zipForm?.querySelector('[data-area-check]')?.addEventListener('click', () => {
  const zip = zipForm.querySelector('input');
  const target = document.getElementById('area-result');
  if (!/^[0-9]{5}$/.test(zip.value.trim())) {
    target.textContent = 'Please enter a valid five-digit US ZIP code.';
    zip.setAttribute('aria-invalid', 'true');
    zip.focus();
    return;
  }
  zip.removeAttribute('aria-invalid');
  target.textContent = `Coverage for ${zip.value.trim()} cannot be confirmed. No service areas have been verified for this demo.`;
});

// The intake is a local validation demonstration: no fetch, storage, dispatch, or analytics.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const previewButton = document.getElementById('preview-request');
  if (previewButton) previewButton.disabled = false;
  // Defense in depth: browser navigation must never submit example details.
  contactForm.addEventListener('submit', e => e.preventDefault());
  const params = new URLSearchParams(location.search);
  const route = Object.hasOwn(routes, params.get('concern')) ? routes[params.get('concern')] : null;
  const topicField = contactForm.querySelector('#customer-service');
  const typeField = contactForm.querySelector('#request-type');
  const requestedTopic = route?.service || params.get('service');
  const requestedType = route?.intent || params.get('intent');
  const knownTopic = requestedTopic && [...topicField.options].some(o => o.value === requestedTopic);
  const knownType = requestedType && [...typeField.options].some(o => o.value === requestedType);
  if (knownTopic) topicField.value = requestedTopic;
  if (knownType) typeField.value = requestedType;
  else if (requestedTopic === 'replacement') typeField.value = 'estimate';
  else if (requestedTopic === 'maintenance') typeField.value = 'maintenance';

  if (knownTopic || route) {
    const context = document.getElementById('request-context');
    const title = document.getElementById('request-context-title');
    title.textContent = route?.title || `From the ${topicField.selectedOptions[0].text} guide`;
    context.hidden = false;
  }

  const status = document.getElementById('contact-status');
  const fields = [...contactForm.querySelectorAll('input, select, textarea')];
  for (const field of fields) {
    for (const type of ['input', 'change']) field.addEventListener(type, () => {
      if (field.checkValidity()) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
      status.textContent = '';
      delete status.dataset.state;
    });
  }
  previewButton?.addEventListener('click', () => {
    const invalid = fields.find(field => !field.checkValidity());
    if (invalid) {
      invalid.setAttribute('aria-invalid', 'true');
      invalid.setAttribute('aria-describedby', 'contact-status');
      status.dataset.state = 'error';
      const label = invalid.labels?.[0]?.textContent?.replace('*', '').trim() || 'This field';
      status.textContent = invalid.type === 'checkbox'
        ? 'Please acknowledge that this is a demo before previewing.'
        : `Please check ${label.toLowerCase()} and use sample information.`;
      invalid.focus();
      return;
    }
    status.dataset.state = 'success';
    status.textContent = 'Preview complete. Nothing was submitted, saved on a server, dispatched, or scheduled. This was only a local form-validation example.';
  });
}

/* The hero uses transformed image layers, never simulated sensor readings.
 * Motion is subtle and optional. When reduced motion is requested, all layers
 * remain stationary and no frame loop runs. */
const heroParallax = document.querySelector('[data-hero-parallax]');
if (heroParallax) {
  const image = heroParallax.querySelector('[data-hero-asset]');
  const fallback = heroParallax.querySelector('.hero-cinematic-fallback');
  const scene = heroParallax.querySelector('[data-hero-scene]');
  const layers = [...scene.querySelectorAll('[data-parallax-depth]')];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  function showFallback() {
    heroParallax.classList.add('hero-asset-unavailable');
    if (fallback) fallback.hidden = false;
  }
  if (image?.complete && !image.naturalWidth) showFallback();
  image?.addEventListener('error', showFallback, { once: true });

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let within = false;

  function resetLayers() {
    for (const layer of layers) {
      layer.style.removeProperty('--hero-depth-x');
      layer.style.removeProperty('--hero-depth-y');
    }
  }
  function updateScene() {
    frame = 0;
    if (motionPreference.matches || !finePointer.matches || heroParallax.classList.contains('hero-asset-unavailable')) {
      resetLayers();
      return;
    }
    const rect = scene.getBoundingClientRect();
    const viewport = window.innerHeight || 800;
    const centerOffset = Math.max(-1, Math.min(1, (viewport / 2 - (rect.top + rect.height / 2)) / viewport));
    const pointerEnabled = finePointer.matches && within;
    for (const layer of layers) {
      const depth = Number(layer.dataset.parallaxDepth) || 0;
      const x = (pointerEnabled ? pointerX : 0) * depth * 5;
      const y = ((pointerEnabled ? pointerY * 4 : 0) + centerOffset * 6) * depth;
      layer.style.setProperty('--hero-depth-x', x.toFixed(2) + 'px');
      layer.style.setProperty('--hero-depth-y', y.toFixed(2) + 'px');
    }
  }
  function requestSceneUpdate() {
    if (!frame) frame = requestAnimationFrame(updateScene);
  }
  scene.addEventListener('pointermove', e => {
    if (!finePointer.matches || motionPreference.matches) return;
    const rect = scene.getBoundingClientRect();
    pointerX = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    pointerY = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    within = true;
    requestSceneUpdate();
  }, { passive: true });
  scene.addEventListener('pointerleave', () => {
    within = false;
    pointerX = pointerY = 0;
    requestSceneUpdate();
  });
  window.addEventListener('scroll', requestSceneUpdate, { passive: true });
  window.addEventListener('resize', requestSceneUpdate, { passive: true });
  motionPreference.addEventListener?.('change', requestSceneUpdate);
  finePointer.addEventListener?.('change', requestSceneUpdate);
  requestSceneUpdate();
}
