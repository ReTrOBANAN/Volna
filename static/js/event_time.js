(() => {
  const template = document.querySelector('#event-time-fields');
  const form = template.closest('form');
  const start = form.elements.starts_at;
  const end = form.elements.ends_at;
  const fields = template.content.cloneNode(true);
  const day = fields.querySelector('#event-day');
  const from = fields.querySelector('#event-from');
  const until = fields.querySelector('#event-until');
  [day.value, from.value] = start.value.split('T');
  const [originalEndDay, originalEndTime] = end.value.split('T');
  until.value = originalEndDay === day.value ? originalEndTime : '';

  const startField = start.closest('.form-field');
  const endField = end.closest('.form-field');
  startField.before(fields);
  for (const [field, input] of [[startField, from], [endField, until]]) {
    for (const error of field.querySelectorAll('.field-error')) {
      input.after(error);
      input.setAttribute('aria-invalid', 'true');
    }
  }
  start.type = end.type = 'hidden';
  template.before(start, end);
  startField.remove();
  endField.remove();

  function sync() {
    start.value = day.value && from.value ? day.value + 'T' + from.value : '';
    end.value = day.value && until.value ? day.value + 'T' + until.value : '';
    until.setCustomValidity(start.value && end.value && end.value <= start.value
      ? 'Время «До» должно быть позже времени «С».' : '');
  }

  form.addEventListener('input', sync);
  form.addEventListener('change', sync);
  form.addEventListener('submit', sync);
  sync();
})();
