const $ = (id) => document.getElementById(id);
let items = JSON.parse(localStorage.getItem('items')) || [];

function save() {
  localStorage.setItem('items', JSON.stringify(items));
}

function week() {
  const start = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return items.filter((i) => i.date >= start);
}

function total() {
  return week().reduce((sum, i) => sum + i.amount, 0);
}

// الجديد: مجموع كل تصنيف
function drawSummary() {
  const sums = {};
  week().forEach((i) => {
    const c = i.category || 'تانية';
    sums[c] = (sums[c] || 0) + i.amount;
  });

  $('summary').textContent = '';
  Object.keys(sums).forEach((c) => {
    const p = document.createElement('p');
    p.textContent = c + ': ' + sums[c] + ' جنيه';
    $('summary').append(p);
  });
}