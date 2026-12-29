const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicText = document.getElementById('musicText');
const openBtn = document.getElementById('openBtn');
const letter = document.getElementById('letter');
const photoFrame = document.getElementById('photoFrame');
const hint = document.getElementById('hint');

if (music) {
  music.volume = 0.48;
  music.loop = true;
}

musicBtn?.addEventListener('click', async () => {
  if (!music) return;
  if (music.paused) {
    try {
      await music.play();
      musicBtn.classList.add('playing');
      musicBtn.setAttribute('aria-pressed', 'true');
      musicText.textContent = 'Musik sedang diputar ♪';
    } catch (err) {
      musicText.textContent = 'Periksa file musiknya dulu';
      if (hint) hint.textContent = 'Pastikan file MP3 berada satu folder dengan index.html, ya.';
    }
  } else {
    music.pause();
  }
});

music?.addEventListener('pause', () => {
  musicBtn?.classList.remove('playing');
  musicBtn?.setAttribute('aria-pressed', 'false');
  if (musicText) musicText.textContent = 'Putar lagu kecil ini';
});
music?.addEventListener('play', () => {
  musicBtn?.classList.add('playing');
  musicBtn?.setAttribute('aria-pressed', 'true');
  if (musicText) musicText.textContent = 'Musik sedang diputar ♪';
});

let opened = false;
openBtn?.addEventListener('click', () => {
  opened = !opened;
  letter?.classList.toggle('show', opened);
  photoFrame?.classList.toggle('show', opened);
  letter?.setAttribute('aria-hidden', String(!opened));
  photoFrame?.setAttribute('aria-hidden', String(!opened));
  openBtn.setAttribute('aria-expanded', String(opened));

  if (opened) {
    openBtn.innerHTML = 'Tutup suratnya dulu <span>↗</span>';
    if (hint) hint.textContent = 'Suratnya sudah terbuka. Bacanya santai saja, nggak ada batas waktu. ♡';
    celebrate(42);
    setTimeout(() => letter?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
  } else {
    openBtn.innerHTML = 'Buka surat kecil ini <span>↗</span>';
    if (hint) hint.textContent = 'Surat ditutup sementara. Pesan baiknya tetap berlaku, ya.';
  }
});

function celebrate(amount = 30) {
  const icons = ['🌷', '✨', '🌼', '♡', '⭐', '🍃'];
  for (let i = 0; i < amount; i++) {
    const el = document.createElement('span');
    el.className = 'confetti';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${12 + Math.random() * 15}px`;
    el.style.setProperty('--duration', `${2.4 + Math.random() * 2.2}s`);
    el.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

function makePetals() {
  const icons = ['✿', '🌸', '·', '✧'];
  for (let i = 0; i < 13; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${10 + Math.random() * 12}px`;
    el.style.setProperty('--duration', `${15 + Math.random() * 17}s`);
    el.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
    el.style.animationDelay = `${-Math.random() * 25}s`;
    document.body.appendChild(el);
  }
}
makePetals();

const moodMessages = {
  peluk: 'Kak Yuri, semoga hari ini ada hal kecil yang mengingatkan bahwa Kakak nggak sendirian. Nggak harus menyelesaikan semuanya sekarang. Tarik napas, istirahat sebentar, lalu lanjut kalau sudah siap. 🌷',
  ketawa: 'Breaking news: Kak Yuri ditetapkan sebagai manusia baik yang perlu mendapat jatah libur dari menyelamatkan dunia. Mohon tidak menerima panggilan darurat dari masalah orang lain sebelum minum es teh. WKWKWK 😭',
  tenang: 'Pelan-pelan, Kak. Nggak semua hal harus dipikirkan sekaligus. Untuk beberapa menit ini, cukup hadir di sini, bernapas, dan izinkan diri sendiri beristirahat. 🍃'
};
document.querySelectorAll('[data-mood]').forEach(button => {
  button.addEventListener('click', () => {
    const result = document.getElementById('moodResult');
    if (result) result.textContent = moodMessages[button.dataset.mood];
  });
});
