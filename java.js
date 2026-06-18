// ========== TASK 1 ==========
function extractNumbers(str) {
  return str.match(/\d+/g)?.map(Number) ?? [];
}
function runTask1() {
  const val = document.getElementById('t1-input').value;
  const result = extractNumbers(val);
  document.getElementById('t1-output').textContent =
    result.length ? '[' + result.join(', ') + ']' : '[] — чисел не найдено';
}

// ========== TASK 2 ==========
let t2Timer = null;
function fibonacci(a, b) {
  if (a > 144) return;
  const out = document.getElementById('t2-output');
  out.textContent += (out.textContent ? ', ' : '') + a;
  t2Timer = setTimeout(() => fibonacci(b, a + b), 1000);
}
function runTask2() {
  stopTask2();
  document.getElementById('t2-output').textContent = '';
  fibonacci(0, 1);
}
function stopTask2() {
  clearTimeout(t2Timer);
}

// ========== TASK 3 ==========
async function runTask3() {
  const out = document.getElementById('t3-output');
  out.textContent = 'Загрузка...';
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    out.textContent = data.map((p, i) => (i + 1) + '. ' + p.title).join('\n');
  } catch (e) {
    out.textContent = 'Ошибка: ' + e.message;
  }
}

// ========== TASK 4 ==========
document.getElementById('t4-btns').addEventListener('click', function(e) {
  if (e.target.tagName === 'BUTTON') {
    document.body.style.backgroundColor = e.target.dataset.color;
  }
});

// ========== TASK 5 ==========
function toggleMenu() {
  const menu = document.getElementById('t5-menu');
  const btn = document.querySelector('button[onclick="toggleMenu()"]');
  if (menu.classList.contains('open')) {
    menu.classList.remove('open');
    menu.style.display = 'none';
    btn.textContent = 'Открыть меню';
  } else {
    menu.classList.add('open');
    menu.style.display = 'block';
    btn.textContent = 'Закрыть меню';
  }
}
document.getElementById('t5-menu').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    document.querySelectorAll('#t5-menu li').forEach(function(li) {
      li.classList.remove('active');
    });
    e.target.classList.add('active');
  }
});

// ========== TASK 6 ==========
let t6Interval = null;
let t6Count = 0;
function startCounter() {
  if (t6Interval) return;
  t6Interval = setInterval(function() {
    t6Count++;
    document.getElementById('t6-counter').textContent = t6Count;
    if (t6Count >= 100) {
      clearInterval(t6Interval);
      t6Interval = null;
    }
  }, 1);
}
function resetCounter() {
  clearInterval(t6Interval);
  t6Interval = null;
  t6Count = 0;
  document.getElementById('t6-counter').textContent = '0';
}

// ========== TASK 7 ==========
async function runTask7() {
  const grid = document.getElementById('t7-grid');
  try {
    const res = await fetch('./products.json');
    const products = await res.json();
    const available = products.filter(function(p) { return p.inStock; });
    grid.innerHTML = available.map(function(p) {
      return '<div><strong>' + p.name + '</strong><br/>Цена: $' + p.price + '</div>';
    }).join('');
  } catch (e) {
    grid.innerHTML = 'Ошибка: ' + e.message;
  }
}

runTask7();

// ========== TASK 8 ==========
let t8All = [];
async function runTask8() {
  const grid = document.getElementById('t8-grid');
  grid.innerHTML = 'Загрузка...';
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    t8All = await res.json();
    renderShop(t8All);
  } catch (e) {
    grid.innerHTML = 'Ошибка: ' + e.message;
  }
}
function renderShop(list) {
  const grid = document.getElementById('t8-grid');
  if (!list.length) {
    grid.innerHTML = 'Ничего не найдено';
    return;
  }
  grid.innerHTML = list.map(function(p) {
    return '<div>' +
      '<strong>' + p.title + '</strong><br/>' +
      'Цена: $' + p.price + '<br/>' +
      'Рейтинг: ' + p.rating.rate + ' (' + p.rating.count + ' отзывов)' +
      '</div><hr/>';
  }).join('');
}
function filterShop(q) {
  const filtered = t8All.filter(function(p) {
    return p.title.toLowerCase().indexOf(q.toLowerCase()) !== -1;
  });
  renderShop(filtered);
}