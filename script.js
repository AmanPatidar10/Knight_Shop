const UPI_ID = "patidar-aman10@ptaxis";
const PAYEE_NAME = "Aman Patidar";
const WHATSAPP_NUMBER = "919982325319";

function fruitImg(name) {
  return "Image/" + name.replace(/ /g, "_") + "_Fruit.webp";
}

function gpImg(file) {
  return "Image/" + file;
}

const fruits = [
  { n: "Rocket", r: "Common", t: "Natural", p: "5K", rp: "49", v: "5K", d: 1 },
  { n: "Spin", r: "Common", t: "Natural", p: "7.5K", rp: "69", v: "7.5K", d: 1 },
  { n: "Blade", r: "Common", t: "Natural", p: "30K", rp: "79", v: "50K", d: 1 },
  { n: "Spring", r: "Common", t: "Natural", p: "60K", rp: "109", v: "60K", d: 1 },
  { n: "Bomb", r: "Common", t: "Natural", p: "80K", rp: "139", v: "80K", d: 1 },
  { n: "Smoke", r: "Common", t: "Elemental", p: "100K", rp: "189", v: "100K", d: 1 },
  { n: "Spike", r: "Common", t: "Natural", p: "180K", rp: "229", v: "180K", d: 1 },
  { n: "Flame", r: "Uncommon", t: "Elemental", p: "250K", rp: "299", v: "250K", d: 1 },
  { n: "Ice", r: "Uncommon", t: "Elemental", p: "350K", rp: "499", v: "550K", d: 2 },
  { n: "Sand", r: "Uncommon", t: "Elemental", p: "420K", rp: "549", v: "420K", d: 1 },
  { n: "Dark", r: "Uncommon", t: "Elemental", p: "500K", rp: "559", v: "400K", d: 1 },
  { n: "Eagle", r: "Uncommon", t: "Beast", p: "550K", rp: "569", v: "800K", d: 2 },
  { n: "Diamond", r: "Uncommon", t: "Natural", p: "600K", rp: "569", v: "1M", d: 1 },
  { n: "Light", r: "Rare", t: "Elemental", p: "650K", rp: "649", v: "800K", d: 2 },
  { n: "Rubber", r: "Rare", t: "Natural", p: "750K", rp: "599", v: "700K", d: 1 },
  { n: "Ghost", r: "Rare", t: "Natural", p: "940K", rp: "699", v: "800K", d: 1 },
  { n: "Magma", r: "Rare", t: "Elemental", p: "960K", rp: "799", v: "1.15M", d: 8 },
  { n: "Quake", r: "Legendary", t: "Natural", p: "1M", rp: "819", v: "1M", d: 2 },
  { n: "Buddha", r: "Legendary", t: "Beast", p: "1.2M", rp: "1199", v: "10M", d: 10 },
  { n: "Love", r: "Legendary", t: "Natural", p: "1.3M", rp: "989", v: "1.5M", d: 3 },
  { n: "Creation", r: "Legendary", t: "Natural", p: "1.4M", rp: "999", v: "3.5M", d: 3 },
  { n: "Spider", r: "Legendary", t: "Natural", p: "1.5M", rp: "1029", v: "1.5M", d: 2 },
  { n: "Sound", r: "Legendary", t: "Natural", p: "1.7M", rp: "1049", v: "2.5M", d: 4 },
  { n: "Phoenix", r: "Legendary", t: "Beast", p: "1.8M", rp: "1149", v: "2.75M", d: 3 },
  { n: "Portal", r: "Legendary", t: "Natural", p: "1.9M", rp: "1249", v: "10M", d: 10 },
  { n: "Lightning", r: "Legendary", t: "Elemental", p: "2.1M", rp: "1369", v: "100M", d: 10 },
  { n: "Pain", r: "Legendary", t: "Natural", p: "2.3M", rp: "1449", v: "10M", d: 10 },
  { n: "Blizzard", r: "Legendary", t: "Elemental", p: "2.4M", rp: "1199", v: "5M", d: 5 },
  { n: "Gravity", r: "Mythical", t: "Natural", p: "2.5M", rp: "1329", v: "10M", d: 4 },
  { n: "Mammoth", r: "Mythical", t: "Beast", p: "2.7M", rp: "1189", v: "10M", d: 5 },
  { n: "T-Rex", r: "Mythical", t: "Beast", p: "2.7M", rp: "1199", v: "20M", d: 8 },
  { n: "Dough", r: "Mythical", t: "Elemental", p: "2.8M", rp: "1549", v: "30M", d: 10 },
  { n: "Shadow", r: "Mythical", t: "Natural", p: "2.9M", rp: "1399", v: "6.5M", d: 5 },
  { n: "Venom", r: "Mythical", t: "Natural", p: "3M", rp: "1449", v: "20M", d: 10 },
  { n: "Gas", r: "Mythical", t: "Elemental", p: "3.2M", rp: "1649", v: "60M", d: 8 },
  { n: "Spirit", r: "Mythical", t: "Natural", p: "3.4M", rp: "1599", v: "10M", d: 6 },
  { n: "Tiger", r: "Mythical", t: "Beast", p: "5M", rp: "1799", v: "150M", d: 10 },
  { n: "Yeti", r: "Mythical", t: "Beast", p: "5M", rp: "1899", v: "140M", d: 10 },
  { n: "Kitsune", r: "Mythical", t: "Beast", p: "8M", rp: "1999", v: "490M", d: 10 },
  { n: "Control", r: "Mythical", t: "Natural", p: "9M", rp: "1899", v: "120M", d: 10 },
  { n: "Dragon", r: "Mythical", t: "Beast", p: "15M", rp: "2499", v: "3.2B", d: 10 }
];

const gamepasses = [
  { n: "2x Boss Drops", p: "229", v: "300M", d: 7, rarity: "Legendary", desc: "Double boss rewards", icon: "fa-skull", imgFile: "BadgeBossDrops.webp" },
  { n: "Fast Boats", p: "229", v: "300M", d: 5, rarity: "Rare", desc: "Sail faster", icon: "fa-ship", imgFile: "BadgeBoats.webp" },
  { n: "2x Money", p: "279", v: "390M", d: 9, rarity: "Legendary", desc: "Double Beli", icon: "fa-coins", imgFile: "BadgeMoneyx2.webp" },
  { n: "2x Mastery", p: "279", v: "390M", d: 9, rarity: "Legendary", desc: "Faster mastery", icon: "fa-chart-line", imgFile: "BadgeMasteryx2.webp" },
  { n: "Dark Blade", p: "859", v: "980M", d: 9, rarity: "Mythical", desc: "Legendary sword", icon: "fa-dragon", imgFile: "BadgeDarkBlade.webp" },
  { n: "Fruit Notifier", p: "1699", v: "4.55B", d: 10, rarity: "Mythical", desc: "Detects fruits", icon: "fa-bell", imgFile: "BadgeFruitNotifier.webp" },
  { n: "+1 Fruit Storage", p: "269", v: "330M", d: 10, rarity: "Legendary", desc: "Store +1 extra fruit", icon: "fa-box", imgFile: "BadgeFruitStorage.webp" }
];

const products = [
  { n: "Respawn Bosses", p: "49", v: "200K", d: 2, desc: "Instant boss respawn", icon: "fa-sync-alt", imgFile: "RespawnBosses.webp" },
  { n: "Stat Reset", p: "79", v: "350K", d: 3, desc: "Reset stats", icon: "fa-redo-alt", imgFile: "StatReset.webp" },
  { n: "Change Race", p: "66", v: "500K", d: 4, desc: "Reroll your race", icon: "fa-user-friends", imgFile: "ChangeRace.webp" },
  { n: "5x Legendary Scrolls", p: "799", v: "5M", d: 7, desc: "Crafting materials", icon: "fa-scroll", imgFile: "BadgeLegendaryScrollx5.webp" },
  { n: "3x Mythical Scrolls", p: "1399", v: "12M", d: 9, desc: "Rare crafting materials", icon: "fa-magic", imgFile: "BadgeMythicalScrollx3.webp" }
];

const rarityColor = { Common: "#9A9A9A", Uncommon: "#3C91A7", Rare: "#5A2CA0", Legendary: "#A02C8F", Mythical: "#ff0000", Product: "#3B82F6" };

function parseVal(v) {
  if (typeof v === 'number') return v;
  const s = String(v), u = s.slice(-1).toUpperCase(), n = parseFloat(s.replace(/[KMB,]/gi, ''));
  if (u === 'K') return n * 1e3; if (u === 'M') return n * 1e6; if (u === 'B') return n * 1e9; return n || 0;
}

function fmtShort(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

function esc(s) { return s.replace(/'/g, "\\'"); }

const allTradeItems = [
  ...fruits.map(f => ({ ...f, itemType: 'fruit', displayName: f.n })),
  ...gamepasses.map(g => ({ ...g, r: g.rarity, itemType: 'gamepass', displayName: g.n })),
  ...products.map(p => ({ ...p, r: 'Product', itemType: 'product', displayName: p.n }))
];

let currentUser = localStorage.getItem('bfk_username') || '';

function initUsername() {
  if (currentUser) {
    document.getElementById('usernameModal').style.display = 'none';
    showWelcome();
  }
}

function changeUsername() {
  currentUser = '';
  localStorage.removeItem('bfk_username');
  document.getElementById('welcomeBadge').style.display = 'none';
  document.getElementById('usernameInput').value = '';
  document.getElementById('usernameError').textContent = '';
  document.getElementById('usernameModal').style.display = 'flex';
}

document.getElementById('usernameForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const val = document.getElementById('usernameInput').value.trim();
  if (!val) {
    document.getElementById('usernameError').textContent = 'Please enter your Roblox username';
    return;
  }
  if (val.length < 3) {
    document.getElementById('usernameError').textContent = 'Username must be at least 3 characters';
    return;
  }
  if (val.length > 20) {
    document.getElementById('usernameError').textContent = 'Username must be less than 20 characters';
    return;
  }

  if (confirm('Is "' + val + '" your correct Roblox username?')) {
    currentUser = val;
    localStorage.setItem('bfk_username', val);
    document.getElementById('usernameModal').style.display = 'none';
    showWelcome();
  } else {
    document.getElementById('usernameError').textContent = 'Please enter your correct username';
  }
});

function showWelcome() {
  if (currentUser) {
    document.getElementById('welcomeBadge').style.display = 'inline-flex';
    document.getElementById('welcomeName').textContent = 'Welcome, ' + currentUser;
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  const el = document.getElementById(tabId + 'Tab');
  if (el) el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  if (tabId === 'trade') renderTrade();
  if (tabId === 'history') renderHistory();
}

document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

function getHistory() {
  try { return JSON.parse(localStorage.getItem('bfk_history') || '[]'); }
  catch (e) { return []; }
}

function saveHistory(h) { localStorage.setItem('bfk_history', JSON.stringify(h)); }

function addHistoryEntry(name, price, type) {
  const h = getHistory();
  h.unshift({
    id: Date.now(),
    name,
    price,
    itemType: type,
    date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  });
  if (h.length > 200) h.splice(200);
  saveHistory(h);
}

function deleteHistoryItem(id) {
  const h = getHistory();
  const idx = h.findIndex(i => i.id === id);
  if (idx > -1) {
    h.splice(idx, 1);
    saveHistory(h);
    renderHistory();
  }
}

function clearHistory() {
  if (!confirm('Clear all purchase history?')) return;
  saveHistory([]);
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('historyList'), h = getHistory();
  if (!h.length) {
    list.innerHTML = '<div class="history-empty"><i class="fas fa-shopping-bag"></i><p>No purchase history yet.<br>Buy items to see them here.</p></div>';
    return;
  }
  const iconMap = { fruit: 'fa-apple-alt', gamepass: 'fa-ticket-alt', product: 'fa-box' };
  const labelMap = { fruit: 'Fruit', gamepass: 'GamePass', product: 'Product' };
  const badgeStyleMap = {
    fruit: 'background:rgba(168,85,247,.12);color:#A855F7;border:1px solid rgba(168,85,247,.3);',
    gamepass: 'background:rgba(255,215,0,.08);color:#FFD700;border:1px solid rgba(255,215,0,.2);',
    product: 'background:rgba(59,130,246,.12);color:#3B82F6;border:1px solid rgba(59,130,246,.3);'
  };
  list.innerHTML = '<div class="history-list">' + h.map(i => `<div class="history-item"><div class="hi-icon"><i class="fas ${iconMap[i.itemType] || 'fa-shopping-bag'}"></i></div><div class="hi-body"><div class="hi-name">${i.name}</div><div class="hi-meta"><span class="hi-type-badge" style="${badgeStyleMap[i.itemType] || badgeStyleMap.product}">${labelMap[i.itemType] || i.itemType}</span><span class="hi-date"><i class="fas fa-clock" style="font-size:.55rem;margin-right:2px;"></i>${i.date}</span></div></div><div class="hi-price">${i.price}</div><button class="hi-delete-btn" onclick="deleteHistoryItem(${i.id})" title="Delete"><i class="fas fa-times"></i></button></div>`).join('') + '</div>';
}

let fruitRarity = 'All', fruitType = 'All';
const rarities = ['All', 'Common', 'Uncommon', 'Rare', 'Legendary', 'Mythical'];
const types = ['All', 'Beast', 'Elemental', 'Natural'];

function buildPills() {
  document.getElementById('rarityPills').innerHTML = rarities.map(r => `<button class="pill-btn ${fruitRarity === r ? 'active' : ''}" onclick="setRarity('${r}')">${r}</button>`).join('');
  document.getElementById('typePills').innerHTML = types.map(t => `<button class="pill-btn ${fruitType === t ? 'active' : ''}" onclick="setType('${t}')">${t}</button>`).join('');
}

function setRarity(r) { fruitRarity = r; buildPills(); renderFruits(); }
function setType(t) { fruitType = t; buildPills(); renderFruits(); }

function renderFruits() {
  const search = (document.getElementById('fruitSearch')?.value || '').toLowerCase();
  const filtered = fruits.filter(f => f.n.toLowerCase().includes(search) && (fruitRarity === 'All' || f.r === fruitRarity) && (fruitType === 'All' || f.t === fruitType));
  const grid = document.getElementById('fruitGrid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="no-results">No fruits match your filters.</div>';
    return;
  }
  grid.innerHTML = filtered.map(f => `
        <div class="fruit-card" onclick="openBuy('${esc(f.n)}','₹${f.rp}','fruit')">
          <div class="fruit-card-img">
            <img src="${fruitImg(f.n)}" alt="${f.n}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
            <span class="fallback-letter">${f.n}</span>
          </div>
          <div class="fruit-card-body">
            <div class="fname">${f.n}</div>
            <div class="fprice-row"><span class="fprice-val">${f.v}</span><span class="fprice-inr">₹${f.rp}</span></div>
            <span class="rarity-badge" style="color:${rarityColor[f.r]};border:1px solid ${rarityColor[f.r]}40;background:${rarityColor[f.r]}10;">${f.r}</span>
            <div class="ftype-text">Type: ${f.t}</div>
          </div>
        </div>`).join('');
}

document.getElementById('fruitSearch')?.addEventListener('input', renderFruits);

function renderShops() {
  document.getElementById('gpGrid').innerHTML = gamepasses.map(g => `
        <div class="shop-card" onclick="openBuy('${esc(g.n)}','₹${g.p}','gamepass')">
          <div class="shop-icon">
            <img src="${gpImg(g.imgFile)}" alt="${g.n}" onerror="this.style.display='none';this.parentElement.innerHTML='<i class=\\'fas ${g.icon}\\' style=\\'font-size:2rem;color:var(--gold);\\'></i>';">
          </div>
          <h4>${g.n}</h4><div class="shop-desc">${g.desc}</div>
          <div class="shop-price">₹${g.p}</div><div class="shop-value">Value: ${g.v}</div>
          <span class="rarity-badge" style="color:${rarityColor[g.rarity]};border:1px solid ${rarityColor[g.rarity]}40;margin-top:6px;">${g.rarity}</span>
        </div>`).join('');

  document.getElementById('prodGrid').innerHTML = products.map(p => `
        <div class="shop-card" onclick="openBuy('${esc(p.n)}','₹${p.p}','product')">
          <div class="shop-icon">
            <img src="${gpImg(p.imgFile)}" alt="${p.n}" onerror="this.style.display='none';this.parentElement.innerHTML='<i class=\\'fas ${p.icon}\\' style=\\'font-size:2rem;color:var(--gold);\\'></i>';">
          </div>
          <h4>${p.n}</h4><div class="shop-desc">${p.desc}</div>
          <div class="shop-price">₹${p.p}</div>
        </div>`).join('');
}

let buyData = null;

function getItemImgSrc(name, type) {
  if (type === 'fruit') return fruitImg(name);
  const item = [...gamepasses, ...products].find(i => i.n === name);
  return item ? gpImg(item.imgFile) : '';
}

function openBuy(name, price, type) {
  buyData = { name, price, type };
  const imgSrc = getItemImgSrc(name, type);
  const avatarWrap = document.getElementById('buyAvatarWrap');
  if (imgSrc) {
    avatarWrap.innerHTML = `<img src="${imgSrc}" alt="${name}" onerror="this.parentElement.innerHTML='<span style=\\'font-family:Anton;font-size:2rem;color:rgba(255,255,255,.2);\\'>${name}</span>';">`;
  } else {
    avatarWrap.innerHTML = `<span style="font-family:Anton;font-size:2rem;color:rgba(255,255,255,.2);">${name}</span>`;
  }
  document.getElementById('buyName').textContent = name;
  document.getElementById('buyPrice').textContent = price;
  document.getElementById('buyDialog').classList.add('open');
}

function closeBuyDialog() {
  document.getElementById('buyDialog').classList.remove('open');
  buyData = null;
}

let lastPurchase = null;

function confirmBuy() {
  if (!buyData) return;
  lastPurchase = { ...buyData };
  closeBuyDialog();
  addHistoryEntry(lastPurchase.name, lastPurchase.price, lastPurchase.type);
  showQrDialog(lastPurchase.name, lastPurchase.price);
}

function showQrDialog(name, price) {
  const amt = price.replace(/[^0-9.]/g, '');
  const upiUrl = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amt}&cu=INR&tn=${encodeURIComponent('Blox Fruit - ' + name)}`;
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=10&data=${encodeURIComponent(upiUrl)}`;
  document.getElementById('qrSubtitle').textContent = 'Paying for: ' + name;
  document.getElementById('qrImg').src = qrApiUrl;
  document.getElementById('qrBadge').textContent = 'Total: ' + price;
  document.getElementById('qrDialog').classList.add('open');
}

function showPaymentConfirmation() {
  document.getElementById('qrDialog').classList.remove('open');
  document.getElementById('confirmDialog').classList.add('open');
}

function closeConfirmDialog() {
  document.getElementById('confirmDialog').classList.remove('open');
  document.getElementById('qrDialog').classList.add('open');
}

function paymentComplete() {
  document.getElementById('confirmDialog').classList.remove('open');
  if (lastPurchase) {
    const msg = `*BLOX FRUIT KNIGHT - Payment Complete*%0A%0A`
      + `*Roblox User:* ${currentUser || 'Unknown'}%0A`
      + `*Item:* ${lastPurchase.name}%0A`
      + `*Price:* ${lastPurchase.price}%0A`
      + `*Date:* ${new Date().toLocaleString('en-IN')}%0A%0A`
      + `Payment has been completed via UPI.`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(waUrl, '_blank');
    showWaToast(`Payment info sent to WhatsApp for "${lastPurchase.name}"`);
    lastPurchase = null;
  }
}

function paymentNo() {
  document.getElementById('qrDialog').classList.remove('open');
  lastPurchase = null;
}

function showWaToast(text) {
  const toast = document.getElementById('waToast');
  document.getElementById('waToastText').textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

function copyUPI() {
  navigator.clipboard.writeText(UPI_ID).then(() => alert('UPI ID copied!')).catch(() => prompt('Copy UPI ID:', UPI_ID));
}

let yourItems = [null, null, null, null], theirItems = [null, null, null, null];
let pickerSide = null, pickerIdx = null;

function buildStats(items) {
  const raw = items.reduce((s, it) => s + (it ? parseVal(it.v) : 0), 0);
  const cnt = items.filter(Boolean).length;
  const avg = cnt ? Math.round(items.reduce((s, it) => s + (it ? it.d : 0), 0) / cnt * 10) / 10 : 0;
  return { raw, display: fmtShort(raw), avg };
}

function getTradeItemImg(item) {
  if (item.itemType === 'fruit') return fruitImg(item.displayName);
  return item.imgFile ? gpImg(item.imgFile) : '';
}

function renderTrade() {
  const del = document.getElementById('deleteModeToggle')?.checked || false;
  const you = buildStats(yourItems), them = buildStats(theirItems);
  document.getElementById('yourValue').textContent = you.display;
  document.getElementById('yourDemand').textContent = you.avg + '/10';
  document.getElementById('theirValue').textContent = them.display;
  document.getElementById('theirDemand').textContent = them.avg + '/10';

  function renderSlots(containerId, items, side) {
    const el = document.getElementById(containerId);
    el.innerHTML = items.map((item, idx) => {
      if (item) {
        const col = rarityColor[item.r] || '#A855F7';
        const imgSrc = getTradeItemImg(item);
        const imgHtml = imgSrc
          ? `<img src="${imgSrc}" alt="${item.displayName}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><span class="slot-letter" style="color:${col};display:none;">${item.displayName}</span>`
          : `<span class="slot-letter" style="color:${col};">${item.displayName}</span>`;
        return `<div class="slot filled ${del ? 'delete-mode' : ''}" onclick="handleSlotClick('${side}',${idx})" style="border-color:${col}60;">${del ? '<i class="fas fa-trash-alt del-icon"></i>' : ''}${imgHtml}<span class="slot-name-tag">${item.displayName}</span></div>`;
      }
      return `<div class="slot" onclick="handleSlotClick('${side}',${idx})"><i class="fas fa-plus-circle add-icon"></i><span class="add-text">Add</span></div>`;
    }).join('');
  }
  renderSlots('yourSlots', yourItems, 'your');
  renderSlots('theirSlots', theirItems, 'their');

  const diff = you.raw - them.raw;
  let verdict = 'FAIR TRADE', color = 'var(--warning)', icon = 'fa-coins';
  if (diff > 500000) { verdict = 'YOUR WIN'; color = 'var(--success)'; icon = 'fa-trophy'; }
  else if (diff < -500000) { verdict = 'THEIR WIN'; color = 'var(--danger)'; icon = 'fa-exclamation-triangle'; }
  document.getElementById('tradeResult').innerHTML = `<div class="verdict-row"><i class="fas ${icon} verdict-icon" style="color:${color};"></i><div class="verdict-text" style="color:${color};">${verdict}</div></div><div class="value-diff">Difference: ${fmtShort(Math.abs(diff))}</div>`;
}

window.handleSlotClick = function (side, idx) {
  const del = document.getElementById('deleteModeToggle')?.checked || false;
  if (del) {
    if (side === 'your') yourItems[idx] = null; else theirItems[idx] = null;
    renderTrade();
  } else {
    pickerSide = side; pickerIdx = idx; pickerCat = 'all';
    document.getElementById('pickerSearch').value = '';
    buildPickerCats(); renderPickerItems();
    document.getElementById('pickerModal').classList.add('open');
  }
};

let pickerCat = 'all';
const pickerCatsData = [{ id: 'all', label: 'All' }, { id: 'fruit', label: 'Fruits' }, { id: 'gamepass', label: 'Passes' }, { id: 'product', label: 'Products' }];

function buildPickerCats() {
  document.getElementById('pickerCats').innerHTML = pickerCatsData.map(c => `<button class="picker-cat-btn ${pickerCat === c.id ? 'active' : ''}" onclick="setPickerCat('${c.id}')">${c.label}</button>`).join('');
}

window.setPickerCat = function (id) { pickerCat = id; buildPickerCats(); renderPickerItems(); };

function renderPickerItems() {
  const search = (document.getElementById('pickerSearch')?.value || '').toLowerCase();
  let filtered = allTradeItems.filter(it => (pickerCat === 'all' || it.itemType === pickerCat) && it.displayName.toLowerCase().includes(search));
  const container = document.getElementById('pickerItems');
  if (!filtered.length) {
    container.innerHTML = '<div class="no-results" style="grid-column:1/-1;">No items found</div>';
    return;
  }

  const badgeColors = {
    fruit: { c: '#A855F7', bg: 'rgba(168,85,247,.15)' },
    gamepass: { c: '#FFD700', bg: 'rgba(255,215,0,.1)' },
    product: { c: '#3B82F6', bg: 'rgba(59,130,246,.15)' }
  };
  const badgeLabel = { fruit: 'Fruit', gamepass: 'GP', product: 'Item' };

  container.innerHTML = filtered.map(it => {
    const bc = badgeColors[it.itemType] || badgeColors.product;
    let imgSrc = (it.itemType === 'fruit') ? fruitImg(it.displayName) : (it.imgFile ? gpImg(it.imgFile) : '');
    const imgHtml = imgSrc
      ? `<img src="${imgSrc}" alt="${it.displayName}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><div class="pi-letter" style="color:${rarityColor[it.r] || '#A1A1AA'};display:none;">${it.displayName}</div>`
      : `<div class="pi-letter" style="color:${rarityColor[it.r] || '#A1A1AA'};">${it.displayName}</div>`;
    return `<div class="picker-item" onclick="selectPickerItem('${esc(it.displayName)}','${it.itemType}')">${imgHtml}<div class="pi-name">${it.displayName}</div><div class="pi-value">${it.v}</div><span class="pi-badge" style="color:${bc.c};background:${bc.bg};">${badgeLabel[it.itemType] || 'Item'}</span></div>`;
  }).join('');
}

window.selectPickerItem = function (name, type) {
  const found = allTradeItems.find(i => i.displayName === name && i.itemType === type);
  if (found && pickerSide !== null && pickerIdx !== null) {
    if (pickerSide === 'your') yourItems[pickerIdx] = { ...found };
    else theirItems[pickerIdx] = { ...found };
    closePicker();
    renderTrade();
  }
};

function closePicker() {
  document.getElementById('pickerModal').classList.remove('open');
  pickerSide = null;
}

document.addEventListener('DOMContentLoaded', function () {
  initUsername();
  buildPills();
  renderFruits();
  renderShops();
  renderTrade();
  renderHistory();

  document.getElementById('deleteModeToggle')?.addEventListener('change', renderTrade);
  document.getElementById('resetTradeBtn')?.addEventListener('click', () => {
    yourItems = [null, null, null, null];
    theirItems = [null, null, null, null];
    renderTrade();
  });
  document.getElementById('pickerSearch')?.addEventListener('input', renderPickerItems);
  document.getElementById('buyDialog').addEventListener('click', (e) => {
    if (e.target.id === 'buyDialog') closeBuyDialog();
  });
  document.getElementById('qrDialog').addEventListener('click', (e) => {
    if (e.target.id === 'qrDialog') paymentNo();
  });
  document.getElementById('confirmDialog').addEventListener('click', (e) => {
    if (e.target.id === 'confirmDialog') closeConfirmDialog();
  });
  document.getElementById('pickerModal').addEventListener('click', (e) => {
    if (e.target.id === 'pickerModal') closePicker();
  });
});
