import { areas, timings } from '../lib/comfort-plan.js';

/** In-browser service-request example: no network, persistence or dispatch. */
export function initRequestPreview({ routes }) {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const previewButton = document.getElementById('preview-request');
  const sampleButton = document.getElementById('fill-sample');
  const editButton = document.getElementById('edit-preview');
  const summary = document.getElementById('request-preview');
  const status = document.getElementById('contact-status');
  const topicField = form.querySelector('#customer-service');
  const typeField = form.querySelector('#request-type');
  const noteField = form.querySelector('#customer-message');
  const nameField = form.querySelector('#customer-name');
  const emailField = form.querySelector('#customer-email');
  const zipField = form.querySelector('#customer-zip');
  const acknowledgment = form.querySelector('#demo-understanding');
  const fields = [...form.querySelectorAll('input, select, textarea')];

  // Defense in depth: there is no form action or named field, and no native submission.
  form.addEventListener('submit', event => event.preventDefault());
  if (previewButton) previewButton.disabled = false;
  if (sampleButton) sampleButton.disabled = false;

  const params = new URLSearchParams(location.search);
  const concern = params.get('concern');
  const route = concern && Object.hasOwn(routes, concern) ? routes[concern] : null;
  const requestedTopic = route?.service || params.get('service');
  const requestedType = route?.intent || params.get('intent');
  if (requestedTopic && [...topicField.options].some(option => option.value === requestedTopic)) topicField.value = requestedTopic;
  if (requestedType && [...typeField.options].some(option => option.value === requestedType)) typeField.value = requestedType;
  else if (requestedTopic === 'replacement') typeField.value = 'estimate';
  else if (requestedTopic === 'maintenance') typeField.value = 'maintenance';

  // Only known enumerated values from the guided experience may become prefill.
  const requestedArea = params.get('area');
  const requestedTiming = params.get('timing');
  if (route && requestedArea && requestedTiming && Object.hasOwn(areas, requestedArea) && Object.hasOwn(timings, requestedTiming)) {
    noteField.value = [route.title, 'Area: ' + areas[requestedArea] + '.', 'Timing: ' + timings[requestedTiming] + '.'].join(' ');
  }

  if (topicField.value || route) {
    const context = document.getElementById('request-context');
    document.getElementById('request-context-title').textContent =
      route?.title || `From the ${topicField.selectedOptions[0].text} guide`;
    context.hidden = false;
  }

  const isInvalid = field => !field.checkValidity()
    || (['customer-name','customer-message'].includes(field.id) && field.value.trim().length < (field.id === 'customer-name' ? 2 : 10));

  const labelText = field => field.labels?.[0]?.textContent?.replace('*', '').trim() || 'This field';
  function setFieldError(field, error) {
    const message = document.getElementById(`${field.id}-error`);
    if (message) { message.textContent = error || ''; message.hidden = !error; }
    if (error) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
  function clearPreview() {
    if (summary) summary.hidden = true;
    status.textContent = '';
    delete status.dataset.state;
  }
  for (const field of fields) {
    for (const eventType of ['input', 'change']) field.addEventListener(eventType, () => {
      setFieldError(field, '');
      clearPreview();
    });
  }

  sampleButton?.addEventListener('click', () => {
    nameField.value = 'Alex Sample';
    emailField.value = 'alex@example.com';
    zipField.value = '00000';
    if (!topicField.value) topicField.value = 'cooling';
    if (!typeField.value) typeField.value = topicField.value === 'replacement' ? 'estimate' :
      topicField.value === 'maintenance' ? 'maintenance' : 'repair';
    // Sample observations match the selected guide; they are illustrative, not diagnoses.
    const exampleNotes = {
      cooling: 'The upstairs room stays warm even while the thermostat is set to cool.',
      heating: 'The living room stays cold even when the heating is switched on.',
      'heat-pumps': 'We are comparing heat-pump options and want to understand what a home assessment involves.',
      'air-quality': 'We have noticed dust in several rooms and have questions about filtration.',
      maintenance: 'We are planning a routine system check and want to understand what is included.',
      replacement: 'We are considering a replacement and want to ask about sizing and installation.',
      unsure: 'The upstairs rooms feel different from the rest of the home at different times.',
    };
    if (!noteField.value.trim()) noteField.value = exampleNotes[topicField.value] || exampleNotes.unsure;
    for (const field of fields) setFieldError(field, '');
    clearPreview();
    acknowledgment.focus();
    status.textContent = 'Fictional example values added. Check the acknowledgment, then preview.';
  });

  previewButton?.addEventListener('click', () => {
    for (const field of fields) setFieldError(field, '');
    const invalid = fields.find(isInvalid);
    if (invalid) {
      const message = invalid.type === 'checkbox'
        ? 'Please acknowledge that no request will be submitted.'
        : `Enter a valid sample value for ${labelText(invalid).toLowerCase()}.`;
      setFieldError(invalid, message);
      status.dataset.state = 'error';
      status.textContent = 'Check the highlighted field to continue the example.';
      if (summary) summary.hidden = true;
      invalid.focus();
      return;
    }
    document.getElementById('preview-topic').textContent = topicField.selectedOptions[0].text;
    document.getElementById('preview-intent').textContent = typeField.selectedOptions[0].text;
    document.getElementById('preview-notes').textContent = noteField.value.trim();
    summary.hidden = false;
    status.dataset.state = 'success';
    status.textContent = 'Preview complete. Nothing was submitted, saved on a server, dispatched, or scheduled.';
    summary.focus();
  });
  editButton?.addEventListener('click', () => {
    clearPreview();
    topicField.focus();
  });
}
