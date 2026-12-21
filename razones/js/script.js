const reasonsGrid = document.getElementById('reasonsGrid');
const memoryGrid = document.getElementById('memoryGrid');
const filters = document.querySelectorAll('.filter');

const memoryPhotos = [
  '7c902e8b5b1a04374b6b940d4f4b53f0.jpg', 'IMG_20260602_185223.jpg', 'IMG-20260706-WA0049.jpg', 'IMG-20260725-WA0006.jpg',
  'IMG-20260725-WA0011.jpg', 'IMG-20260726-WA0007 (1).jpg', 'IMG-20260727-WA0011.jpg', 'IMG-20260727-WA0181.jpg',
  'IMG-20260810-WA0008.jpg', 'IMG-20260810-WA0009.jpg', 'IMG-20260814-WA0046.jpg', 'IMG-20260814-WA0047.jpg',
  'IMG-20260814-WA0048.jpg', 'IMG-20260814-WA0049.jpg', 'IMG-20260814-WA0050.jpg', 'IMG-20260814-WA0051.jpg',
  'IMG-20260814-WA0055.jpg', 'IMG-20260814-WA0056.jpg', 'IMG-20260817-WA0000.jpg', 'IMG-20260817-WA0049.jpg',
  'IMG-20260819-WA0002.jpg', 'IMG-20260819-WA0003.jpg', 'IMG-20260819-WA0003~2.jpg', 'IMG-20260819-WA0004.jpg',
  'IMG-20260820-WA0052.jpg', 'IMG-20260820-WA0054.jpg', 'IMG-20260820-WA0056.jpg', 'IMG-20260821-WA0002.jpg',
  'Screenshot_20260810_085934.jpg', 'Screenshot_20260810_085934~2.jpg', 'Screenshot_20260810_090150.jpg',
  'Screenshot_20260814_133026.jpg', 'she.jpg'
].map((file, index) => ({ file: `../assets/photos/${file}`, title: `Recuerdo ${String(index + 1).padStart(2, '0')}`, date: 'museo de nosotros' }));

const chatSources = [
  '../data/conversations/WhatsApp%20Chat%20with%20Castorsita%20(2).txt',
  '../data/conversations/Chat%20History%20with%20Castorcita.txt'
];

const loveWords = /te amo|mi vida|mi lugar seguro|nuestra niña|nuestra familia|mi niña|lunita|fokita linda|formemos una familia|te extraño|nadie más|necesito|nesecito|nuestra canción|nuestra cancion|especial|me tranquilizas|tú no eres el problema|tu no eres el problema/i;
const storyWords = /nuestra niña|nuestra familia|mi niña|formemos una familia|nuestra canción/i;
const poemWords = /te amo|mi vida|mi lugar seguro|lunita|fokita linda|te extraño|necesito|especial|me tranquilizas/i;

function normalizeSpeaker(speaker) {
  return /arturo|arthur_l0st/i.test(speaker) ? 'Arturo' : 'Luz';
}

function parseChatFile(rawText) {
  return rawText.split(/\r?\n/).flatMap(line => {
    const whatsapp = line.match(/^(\d{1,2}\/\d{1,2}\/\d{2}),\s*(.*?)\s-\s([^:]+):\s(.+)$/);
    const exported = line.match(/^(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})\s+UTC\s+([^:]+):\s(.+)$/);
    const match = whatsapp || exported;
    if (!match) return [];
    const [, date, timeOrSpeaker, speakerOrText, textValue] = match;
    const speaker = normalizeSpeaker(whatsapp ? speakerOrText : speakerOrText);
    const text = textValue.trim();
    if (!text || text.includes('(file attached)') || /^https?:\/\//i.test(text)) return [];
    const normalizedDate = whatsapp ? `${date} · ${timeOrSpeaker}` : `${date} · ${timeOrSpeaker}`;
    const category = storyWords.test(text) ? 'story' : poemWords.test(text) ? 'poem' : 'love';
    return [{ speaker, date: normalizedDate, text, category, score: scoreMessage(text) }];
  });
}

function scoreMessage(text) {
  let score = Math.min(text.length, 180) / 20;
  if (loveWords.test(text)) score += 5;
  if (storyWords.test(text)) score += 4;
  if (poemWords.test(text) && text.length > 35) score += 2;
  if (/jaja|jaj|awww|sip|nop|sí$/i.test(text) && text.length < 35) score -= 8;
  return score;
}

async function loadChatReasons() {
  try {
    const responses = await Promise.all(chatSources.map(source => fetch(source)));
    if (responses.some(response => !response.ok)) throw new Error('Chat files unavailable');
    const allMessages = (await Promise.all(responses.map(response => response.text()))).flatMap(parseChatFile);
    const unique = [...new Map(allMessages.map(message => [`${message.speaker}|${message.date}|${message.text}`, message])).values()];
    const selected = unique.filter(message => message.score > 3).sort((a, b) => b.score - a.score);
    const speakers = ['Arturo', 'Luz'];
    const balanced = speakers.flatMap(speaker => selected.filter(message => message.speaker === speaker).slice(0, 40));
    return [...new Map([...balanced, ...selected].map(message => [`${message.speaker}|${message.date}|${message.text}`, message])).values()].slice(0, 100);
  } catch {
    return chatReasons.map(([speaker, date, text]) => ({ speaker, date, text, category: 'love', score: 1 }));
  }
}

let loadedReasons = [];

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

function renderReasons(filter = 'all') {
  const visible = filter === 'all' ? loadedReasons : loadedReasons.filter(message => message.speaker === filter || message.category === filter);
  reasonsGrid.innerHTML = visible.map(message => {
    const number = loadedReasons.indexOf(message) + 1;
    const label = message.category === 'story' ? 'historia' : message.category === 'poem' ? 'fragmento' : 'amor';
    return `<article class="reason-card"><span class="number">${String(number).padStart(2, '0')}</span><span class="speaker">${escapeHtml(message.speaker)} · ${label}</span><p>${escapeHtml(message.text)}</p><time>${escapeHtml(message.date)}</time></article>`;
  }).join('');
}

function renderMuseum() {
  if (!memoryGrid) return;
  memoryGrid.innerHTML = memoryPhotos.map(photo => `<figure class="memory-card"><img src="${photo.file}" alt="${photo.title}" loading="lazy"><figcaption>${photo.title}<time>${photo.date}</time></figcaption></figure>`).join('');
}

filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  filter.classList.add('active');
  renderReasons(filter.dataset.filter);
}));

loadChatReasons().then(reasons => {
  loadedReasons = reasons;
  document.getElementById('totalCount').textContent = loadedReasons.length;
  renderReasons();
});
renderMuseum();
