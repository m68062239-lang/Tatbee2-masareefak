const $ = (id) => document.getElementById(id);
let items = JSON.parse(localStorage.getItem('items')) || [];
const save = () => localStorage.setItem('items', JSON.stringify(items));
const week = () => items.filter((i) => i.date >= Date.now() - 7 * 24 * 60 * 60 * 1000);
const total = () => week().reduce((sum, i) => sum + i.amount, 0);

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

function draw() {
  drawSummary();
  $('total').textContent = total() + ' جنيه';
  $('list').textContent = '';
  week().forEach((i) => {
    const li = document.createElement('li');
    li.textContent = (i.category || 'تانية') + ' | ' + i.what + ': ' + i.amount + ' جنيه';
    const del = document.createElement('button');
    del.textContent = 'امسح';
    del.className = 'delete';
    del.addEventListener('click', () => {
      items = items.filter((x) => x !== i);
      save();
      draw();
    });
    li.append(del);
    $('list').append(li);
  });
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  items.push({ amount: Number($('amount').value), what: $('what').value, category: $('category').value, date: Date.now() });
  save();
  $('form').reset();
  draw();
});

$('send').addEventListener('click', () => {
  const lines = week().map((i) => i.what + ': ' + i.amount + ' جنيه');
  const text = 'مصاريف الأسبوع\n' + lines.join('\n') + '\nالإجمالي: ' + total() + ' جنيه';
  window.open('https://wa.me/?text=' + encodeURIComponent(text));
});

draw();

// جديد: تشغيل ملف العمل من غير نت
if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js');
