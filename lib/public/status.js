const body = document.body;
const themeBtn = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.querySelector('.sidebar');

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function renderDigits(str) {
  const cs = String(str || '').replace(/\s+/g, '').slice(0, 12);
  digitsBox.innerHTML = '';
  for (const ch of cs) {
    const d = document.createElement('div');
    d.className = 'digit';
    d.textContent = ch;
    digitsBox.appendChild(d);
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.remove('dark');
  body.classList.add('light');
}

const setIcon = () => {
  themeBtn.innerHTML = body.classList.contains('dark') ?
    '<i class="bi bi-moon-stars"></i>' :
    '<i class="bi bi-sun"></i>';
}
setIcon();

themeBtn?.addEventListener('click', () => {
  if (body.classList.contains('dark')) {
    body.classList.replace('dark', 'light');
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.replace('light', 'dark');
    localStorage.setItem('theme', 'dark');
  }
  setIcon();
});

let menuClickInProgress = false;

mobileMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  menuClickInProgress = true;
  sidebar.classList.toggle('mobile-open');
  setTimeout(() => {
    menuClickInProgress = false;
  }, 100);
});

function closeMobileMenu() {
  sidebar.classList.remove('mobile-open');
}

document.addEventListener('click', (e) => {
  if (menuClickInProgress) return;
  if (sidebar.classList.contains('mobile-open') &&
    !sidebar.contains(e.target) &&
    e.target !== mobileMenuBtn) {
    closeMobileMenu();
  }
});

function notify(m, t = 'ok') {
  let n = document.getElementById('toast');
  if (!n) {
    n = document.createElement('div');
    n.id = 'toast';
    Object.assign(n.style, {
      position: 'fixed',
      right: '16px',
      bottom: '16px',
      padding: '12px 14px',
      borderRadius: '14px',
      fontWeight: '800',
      boxShadow: '0 10px 25px rgba(0, 0, 0, .18)',
      zIndex: '9999',
      maxWidth: '80vw',
      color: '#0a0e17',
      border: '1px solid rgba(0, 0, 0, .08)'
    });
    document.body.appendChild(n);
  }
  n.style.background = t === 'err' ? '#ffd1dc' : t === 'warn' ? '#ffe9b8' : '#c8ffe9';
  n.textContent = m;
  n.style.opacity = '0';
  n.style.transform = 'translateY(8px)';
  n.style.transition = 'all .2s ease';
  requestAnimationFrame(() => {
    n.style.opacity = '1';
    n.style.transform = 'translateY(0)';
  });
  clearTimeout(notify._t);
  notify._t = setTimeout(() => {
    n.style.opacity = '0';
    n.style.transform = 'translateY(8px)';
  }, 2400);
}

const $ = s => document.querySelector(s);
const phoneInput = $('#phone');
const labelInput = $('#label');
const sendBtn = $('#sendBtn');
const statusBox = $('#status');
const botTypeSelect = $('#botType');
const tokenInput = $('#token');
const refreshBtn = $('#refresh');
const serversGrid = $('#serversGrid');
const codeModal = $('#codeModal');
const btnBack = $('#btnBack');
const digitsBox = $('#digits');

async function connect() {
  const phone = (phoneInput?.value || '').trim();
  const label = (labelInput?.value || '').trim();
  const botType = botTypeSelect.value;
  const token = tokenInput.value.trim();

  const bots = JSON.parse(localStorage.getItem('bots')) || [];
  const exists = bots.some(bot => bot.phone === phone);

  if (exists) {
    notify('Este número ya está registrado', 'warn');
    return;
  }

  if (!phone) {
    notify('Ingresa un número válido', 'warn');
    return;
  }

  if (botType === 'moderador' || botType === 'premium') {
    if (!token || token.length !== 8) {
      notify('Introduce un token válido de longitud 8', 'warn');
      return;
    }
  }

  statusBox.classList.remove('hidden');
  sendBtn.disabled = true;
  try {
    const response = await fetch('/start-pairing', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({ phone, label, botType, token })
    });
    const data = await response.json();
    statusBox.classList.add('hidden');
    sendBtn.disabled = false;
    if (!data.ok) throw new Error(data.error || 'No se pudo generar el código');
    const raw = String(data.code || '');
    renderDigits(raw || '------');
    kId.textContent = data.id || data.phone || '—';
    kCode.textContent = raw || '—';
    kStatus.textContent = data.status || '—';
    dlMeta.textContent = data.status === 'already_linked' ? 'Ya vinculado' : 'Código generado';
    notify('Código generado', 'ok');

    const newBot = {
      phone: phone,
      label: label || 'Sin nombre',
      botType: botType,
      token: botType !== 'subbot' ? token : '',
      longName: 'Alya Wa Bot',
      shortName: 'Alya',
      prefix: '/',
      owner: 'Oculto por privacidad',
      banner: 'https://cdn.stellarwa.xyz/files/f9nX.jpeg',
      icon: 'https://cdn.stellarwa.xyz/files/jjiM.jpeg',
      currency: 'Coins',
      code: raw
    };

    bots.push(newBot);
    localStorage.setItem('bots', JSON.stringify(bots));
    openModal(codeModal);
    await loadBots();
  } catch (e) {
    statusBox.classList.add('hidden');
    sendBtn.disabled = false;
    notify(e.message || 'Error de conexión', 'err');
  }
}

sendBtn?.addEventListener('click', connect);
refreshBtn?.addEventListener('click', loadBots);

function loadBots() {
  const serversGrid = $('#serversGrid');
  serversGrid.innerHTML = '';

  const bots = JSON.parse(localStorage.getItem('bots')) || [];

  if (bots.length === 0) {
    document.getElementById('emptyMsg').classList.remove('hidden');
    return;
  }

  bots.forEach(bot => {
    const botElement = document.createElement('div');
    botElement.className = 'server-card';
    botElement.dataset.botId = bot.phone;

    fetch(`/bots/status?phone=${encodeURIComponent(bot.phone)}`)
      .then(response => response.json())
      .then(statusData => {
        const botStatus = statusData.ok ? statusData.status : 'Desconocido';
        const onlineStatus = botStatus === 'online' ? 'En línea' : 'Desconectado';
        const profileImage = 'https://cdn.stellarwa.xyz/files/jjiM.jpeg';

        botElement.innerHTML = `
          <div class="server-header">
            <div class="server-avatar">
              <img src="${profileImage}" alt="Avatar del Bot" style="width: 50px; height: 50px; border-radius: 50%;" />
            </div>
            <div class="server-info">
              <div class="server-name">${escapeHtml(bot.label || 'Sin nombre')}</div>
              <div class="server-jid">${escapeHtml(bot.phone || '')}</div>
              <div class="server-status">
                <span class="dot ${botStatus === 'online' ? 'online' : 'offline'}"></span>
                <span>${onlineStatus}</span>
              </div>
              <div class="server-type">Tipo: ${bot.botType === 'moderador' ? 'Moderador' : bot.botType === 'premium' ? 'Premium' : 'Gratuito'}</div>
            </div>
          </div>
        `;
      })
      .catch(() => {
        botElement.innerHTML = `
          <div class="server-header">
            <div class="server-avatar">
              <img src="${profileImage}" alt="Avatar del Bot" style="width: 50px; height: 50px; border-radius: 50%;" />
            </div>
            <div class="server-info">
              <div class="server-name">${escapeHtml(bot.label || 'Sin nombre')}</div>
              <div class="server-jid">${escapeHtml(bot.phone || '')}</div>
              <div class="server-status">
                <span class="dot offline"></span>
                <span>Desconocido</span>
              </div>
              <div class="server-type">Tipo: ${bot.botType === 'moderador' ? 'Moderador' : bot.botType === 'premium' ? 'Premium' : 'Gratuito'}</div>
            </div>
          </div>
        `;
      });

    botElement.addEventListener('click', () => {
      showBotDetail(bot);
    });

    serversGrid.appendChild(botElement);
  });

  document.getElementById('emptyMsg').classList.add('hidden');
}

function showBotDetail(bot) {
  const botDetailView = $('#botDetailView');
  botDetailView.classList.remove('hidden');
  $('#detailBotName').textContent = bot.label || 'Sin nombre';
  $('#detailJid').textContent = bot.phone || '—';
  $('#detailName').textContent = bot.longName || '—';
  $('#detailType').textContent = bot.botType;

  const DIGITS = (s = "") => String(s).replace(/\D/g, "");

  function normalizePhoneForPairing(input) {
    let s = DIGITS(input);
    if (!s) return "";
    if (s.startsWith("0")) s = s.replace(/^0+/, "");
    if (s.length === 10 && s.startsWith("3")) {
      s = "57" + s;
    }
    if (s.startsWith("52") && !s.startsWith("521") && s.length >= 12) {
      s = "521" + s.slice(2);
    }
    if (s.startsWith("54") && !s.startsWith("549") && s.length >= 11) {
      s = "549" + s.slice(2);
    }
    return s;
  }

  const jid = `${normalizePhoneForPairing(bot.phone)}@s.whatsapp.net`;
  $('#detailId').textContent = jid;

  fetch(`/bots/status?phone=${encodeURIComponent(bot.phone)}`)
    .then(response => response.json())
    .then(statusData => {
      const onlineStatus = statusData.ok && statusData.status === 'online' ? 'En línea' : 'Desconectado';
      $('#detailStatusText').textContent = onlineStatus;
      $('#detailStatus').textContent = onlineStatus;
      $('#detailStatusDot').className = `dot ${statusData.ok && statusData.status === 'online' ? 'online' : 'offline'}`;
    });

  $('#detailCustomize').onclick = () => {
    closeBotDetail();
    openEditBotSection(bot);
  };

  document.getElementById('backToList').onclick = () => {
    botDetailView.classList.add('hidden');
    $('#botsSection').classList.remove('hidden');
  };

  document.getElementById('detailReload').onclick = () => {
    const phone = bot.phone;
    const botType = bot.botType;
    reloadBot(phone, botType);
  };
}

async function reloadBot(phone, botType) {
  try {
    const response = await fetch(`/bots/reload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({ phone, botType })
    });

    const data = await response.json();

    if (response.ok) {
      notify(`Bot reiniciado: ${data.message}`, 'ok');
      await loadBots();
    } else {
      notify(data.message || 'Error al reiniciar el bot', 'err');
    }
  } catch (error) {
    notify(error.message || 'Error de conexión', 'err');
  }
}

function closeBotDetail() {
  $('#botDetailView').classList.add('hidden');
}

function openEditBotSection(bot) {
  const customSection = $('#customSection');
  customSection.classList.remove('hidden');

  $('#editLongName').value = bot.longName || 'Alya Wa Bot';
  $('#editShortName').value = bot.shortName || 'Alya';
  $('#editPrefix').value = bot.prefix || '/';
  $('#editOwner').value = bot.owner || 'Oculto por privacidad';
  $('#editBanner').value = bot.banner || 'https://cdn.stellarwa.xyz/files/f9nX.jpeg';
  $('#editIcon').value = bot.icon || 'https://cdn.stellarwa.xyz/files/jjiM.jpeg';
  $('#editCurrency').value = bot.currency || 'Coins';
  document.getElementById('customSave').onclick = () => {
    saveBotConfig(bot.phone);
  };

  document.getElementById('customBack').onclick = () => {
    customSection.classList.add('hidden');
    $('#botsSection').classList.remove('hidden');
  };
}

function saveBotConfig(phone) {
  const longName = $('#editLongName').value.trim();
  const shortName = $('#editShortName').value.trim();
  const canal = $('#editCanal').value.trim();
    const bodyMenuInput = $('#editBodyMenu').value.trim();
    const menuInput = $('#editMenu').value.trim();
    
    const bodyMenu = bodyMenuInput.replace(/\n\s*\n/g, `\n\n`)   
                          .replace(/\n/g, `\n`);
    const menu = menuInput.replace(/\n\s*\n/g, `\n\n`)   
                          .replace(/\n/g, `\n`);
  const link = $('#editLink').value.trim();
  const prefix = $('#editPrefix').value.trim();
  const owner = $('#editOwner').value.trim();
  const banner = $('#editBanner').value.trim();
  const icon = $('#editIcon').value.trim();
  const currency = $('#editCurrency').value.trim();
  const botType = $('#detailType').textContent; 

if (!/^[A-Za-z]+$/.test(shortName)) {
  notify('El nombre debe contener solo letras y sin espacios', 'err');
  return;
}

if (!(/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(icon))) {
  notify('Debe ser una URL de imagen válida (.jpg, .jpeg, .png, .gif, .webp)', 'err');
  return;
}

if (!(/^https:\/\/whatsapp\.com\/channel\/([0-9A-Za-z]{22,24})$/i.test(canal))) {
  notify('Debe ser una URL de un canal de WhatsApp.', 'err');
  return;
}

  fetch('/edit-bot', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include',
    body: JSON.stringify({
          phone,
          longName,
          shortName,
          prefix,
          owner,
          banner,
          icon,
          currency,
          botType
    })
  })
    .then(response => response.json())
    .then(data => {
      notify(data.message, 'ok');
      const bots = JSON.parse(localStorage.getItem('bots')) || [];
      const botIndex = bots.findIndex(bot => bot.phone === phone);
      if (botIndex !== -1) {
        bots[botIndex] = {
          phone,
          longName,
          shortName,
          prefix,
          owner,
          banner,
          icon,
          currency,
          botType
        };
        localStorage.setItem('bots', JSON.stringify(bots));
      }
      loadBots();
    })
    .catch(err => {
      notify(err.message || 'Error de conexión', 'err');
    });
}

async function loadGlobalStats() {
  try {
    const res = await fetch('/bots/summary');
    const data = await res.json();
    $('#kpiTotal').textContent = `Total Global: ${data.activeBots}`;
    $('#kpiUptime').textContent = `Tiempo: ${data.uptime}`;
    $('#lastUpdated').textContent = data.time;
  } catch (error) {
    notify('Error al cargar las estadísticas globales', 'err');
  }
}

document.getElementById('detailDelete').addEventListener('click', async () => {
  const phone = $('#detailJid').textContent;
  const confirmed = confirm('¿Estás seguro de que deseas eliminar este bot?');

  if (confirmed) {
    try {
      const response = await fetch('/delete-bot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ phone })
      });
      const result = await response.json();

      if (response.ok) {
        notify(result.message, 'ok');
        const bots = JSON.parse(localStorage.getItem('bots')) || [];
        const updatedBots = bots.filter(bot => bot.phone !== phone);
        localStorage.setItem('bots', JSON.stringify(updatedBots));
        closeBotDetail();
        loadBots();
      } else {
        notify(result.message || 'Error al intentar eliminar el bot.', 'err');
      }
    } catch (error) {
      notify(error.message || 'Error de conexión', 'err');
    }
  }
});

async function checkStatus(idDigits) {
  try {
    const r = await fetch('/bots/status?phone=' + encodeURIComponent(idDigits), {
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Error');
    notify('Estado: ' + (j.status || '—'), 'ok');
    await loadBots();
  } catch (e) {
    notify(e.message || 'No se pudo obtener el estado', 'err');
  }
}

function openModal(m) {
  m.classList.add('show');
  m.removeAttribute('aria-hidden');
}

function closeModal(m) {
  m.classList.remove('show');
  m.setAttribute('aria-hidden', 'true');
}

btnBack?.addEventListener('click', () => closeModal(codeModal));
modalClose?.addEventListener('click', () => closeModal(codeModal));

function switchSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

  document.getElementById(section + 'Section').classList.remove('hidden');
  document.querySelector(`[onclick="switchSection('${section}')"]`).classList.add('active');

  const titles = {
    panel: 'Panel Principal',
    connect: 'Conectar Bot',
    bots: 'Mis Bots',
    docs: 'Documentación'
  };

  document.getElementById('pageTitle').textContent = titles[section] || 'Panel Principal';

  if (section === 'bots') {
    loadBots();
  } else if (section === 'panel') {
    loadGlobalStats();
  }
}

(async function init() {
  switchSection('panel');
  loadGlobalStats();
  await loadBots();
  setInterval(loadBots, 60000);
})();
