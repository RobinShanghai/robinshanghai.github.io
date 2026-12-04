'use strict';

const birthdayPicker = (() => {
  const field = document.getElementById('date');
  const dialog = document.getElementById('calendar');
  const use = document.getElementById('use-date');
  const lists = ['years','months','days'].map(id => document.getElementById(id));
  const firstYear = 1900, lastYear = 2100;
  const daysIn = (y,m) => new Date(Date.UTC(y,m,0)).getUTCDate();
  let draft = [];
  function parse(value) {
    const s = value.trim().normalize('NFKC');
    const match = /^(\d{4})(\d{2})(\d{2})$/.exec(s) ||
      /^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})日?$/.exec(s);
    if (!match) return null;
    const [y,m,d] = match.slice(1).map(Number);
    return y >= firstYear && y <= lastYear && m >= 1 && m <= 12 && d >= 1 && d <= daysIn(y,m) ? [y,m,d] : null;
  }
  const format = parts => parts.map(n => String(n).padStart(2,'0')).join('-');
  function normalize() {
    const parts = parse(field.value);
    field.setCustomValidity(parts ? '' : '请填写有效的生日，例如 19980615（1900 至 2100 年）。');
    if (!parts) { field.reportValidity(); return false; }
    field.value = format(parts);
    return true;
  }
  function fill(index,values) {
    const list = lists[index];
    const buttons = values.map(value => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(value);
      button.dataset.value = String(value);
      button.setAttribute('aria-pressed', String(value === draft[index]));
      return button;
    });
    list.replaceChildren(...buttons);
  }
  function updateDays() {
    const count = daysIn(draft[0],draft[1]);
    if (draft[2] > count) draft[2] = 0;
    fill(2,Array.from({length:count},(_,i)=>i+1));
    use.disabled = !draft[2];
  }
  lists.forEach((list,index) => {
    list.addEventListener('click',event => {
      const button = event.target.closest('button');
      if (!button) return;
      list.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
      draft[index] = Number(button.dataset.value);
      button.setAttribute('aria-pressed','true');
      if (index < 2) updateDays();
      use.disabled = !draft[2];
    });
  });
  document.getElementById('pick').addEventListener('click',() => {
    draft = parse(field.value) || [1990,1,0];
    fill(0,Array.from({length:lastYear-firstYear+1},(_,i)=>lastYear-i));
    fill(1,Array.from({length:12},(_,i)=>i+1));
    updateDays();
    dialog.showModal();
    for (const list of lists) {
      const selected = list.querySelector('[aria-pressed="true"]');
      list.scrollTop = selected ? selected.offsetTop-list.firstElementChild.offsetTop-(list.clientHeight-selected.offsetHeight)/2 : 0;
    }
  });
  document.getElementById('cancel-date').addEventListener('click',()=>dialog.close());
  use.addEventListener('click',() => {
    field.value = format(draft);
    field.setCustomValidity('');
    dialog.close();
  });
  field.addEventListener('input',()=>field.setCustomValidity(''));
  return {normalize};
})();