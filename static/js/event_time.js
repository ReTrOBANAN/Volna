(() => {
  const template = document.querySelector('#event-time-fields');
  const form = template.closest('form');
  const start = form.elements.starts_at;
  const end = form.elements.ends_at;
  const fields = template.content.cloneNode(true);
  const day = fields.querySelector('#event-day');
  const from = fields.querySelector('#event-from');
  const until = fields.querySelector('#event-until');
  const otherDay = fields.querySelector('#event-other-day');
  const endDay = fields.querySelector('#event-end-day');
  [day.value, from.value] = start.value.split('T');
  [endDay.value, until.value] = end.value.split('T');
  otherDay.open = Boolean(endDay.value && endDay.value !== day.value);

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
    if (!otherDay.open) endDay.value = '';
    endDay.required = otherDay.open;
    endDay.disabled = !otherDay.open;
    endDay.min = day.value;
    const lastDay = otherDay.open ? endDay.value : day.value;
    start.value = day.value && from.value ? day.value + 'T' + from.value : '';
    end.value = lastDay && until.value ? lastDay + 'T' + until.value : '';
    until.setCustomValidity(start.value && end.value && lastDay === day.value && end.value <= start.value
      ? 'Время «До» должно быть позже времени «С».' : '');
  }

  otherDay.addEventListener('toggle', () => {
    if (otherDay.open && !endDay.value) endDay.value = day.value;
    sync();
  });
  form.addEventListener('input', sync);
  form.addEventListener('change', sync);
  form.addEventListener('submit', sync);
  sync();
})();
