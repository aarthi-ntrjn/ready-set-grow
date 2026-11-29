const DATA_KEY = 'ready-set-grow-data';
const VISIBLE_SIDE_CARDS = 2;

const loadStatusEl = document.getElementById('load-status');
const browserEl = document.getElementById('plant-browser');
const searchInput = document.getElementById('plant-search');
const letterTabsEl = document.getElementById('letter-tabs');
const positionEl = document.getElementById('card-position');
const rolodexEl = document.getElementById('rolodex');
const previousBtn = document.getElementById('previous-plant');
const nextBtn = document.getElementById('next-plant');
const noResultsEl = document.getElementById('no-results');

// Each plant is { id, name, scientificName, family, description, imageUrl, forests: [forest names] }.
let plants = [];
let filtered = [];
let index = 0;

function authHeaders() {
  const headers = { apikey: SUPABASE_ANON_KEY };
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  return headers;
}

async function get(path) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: authHeaders() });
  if (!response.ok) throw new Error(`GET ${path} failed: ${response.status}`);
  return response.json();
}

function forestNamesByPlant(forests, links) {
  const names = new Map();
  for (const { forestId, plantId } of links) {
    const forest = forests.find((item) => item.id === forestId);
    if (!forest) continue;
    if (!names.has(plantId)) names.set(plantId, []);
    names.get(plantId).push(forest.name);
  }
  return names;
}

async function loadFromCloud() {
  const [forests, rows, links] = await Promise.all([
    get('forests?select=id,name'),
    get('plants?select=*'),
    get('forest_plants?select=*'),
  ]);
  const names = forestNamesByPlant(
    forests,
    links.map((link) => ({ forestId: link.forest_id, plantId: link.plant_id }))
  );
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    scientificName: row.scientific_name || '',
    family: row.family || '',
    description: row.description || '',
    imageUrl: row.image_url || '',
    forests: names.get(row.id) || [],
  }));
}

function loadLocal() {
  const stored = JSON.parse(localStorage.getItem(DATA_KEY) || 'null');
  if (!stored) return [];
  const names = forestNamesByPlant(
    stored.forests,
    stored.forests.flatMap((forest) => forest.plantIds.map((plantId) => ({ forestId: forest.id, plantId })))
  );
  return stored.plants.map((plant) => ({
    id: plant.id,
    name: plant.name,
    scientificName: plant.scientificName || '',
    family: plant.family || '',
    description: plant.description || '',
    imageUrl: plant.imageUrl || '',
    forests: names.get(plant.id) || [],
  }));
}

const letterOf = (plant) => plant.name.trim().charAt(0).toUpperCase();

function matches(plant, query) {
  return [plant.name, plant.scientificName, plant.family].some((text) => text.toLowerCase().includes(query));
}

function applySearch() {
  const current = filtered[index];
  const query = searchInput.value.trim().toLowerCase();
  filtered = query ? plants.filter((plant) => matches(plant, query)) : plants;
  const kept = filtered.indexOf(current);
  index = kept === -1 ? 0 : kept;
  render();
}

function select(newIndex) {
  if (!filtered.length) return;
  index = Math.min(Math.max(newIndex, 0), filtered.length - 1);
  render(true);
}

function renderLetterTabs() {
  const available = new Set(filtered.map(letterOf));
  const currentLetter = filtered[index] ? letterOf(filtered[index]) : '';
  letterTabsEl.replaceChildren();
  for (let code = 65; code <= 90; code++) {
    const letter = String.fromCharCode(code);
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = letter;
    tab.disabled = !available.has(letter);
    if (letter === currentLetter) tab.setAttribute('aria-current', 'true');
    tab.addEventListener('click', () => select(filtered.findIndex((plant) => letterOf(plant) === letter)));
    letterTabsEl.append(tab);
  }
}

function sideCard(plant, offset) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'rolodex-card side';
  card.dataset.offset = offset;
  card.setAttribute('aria-label', `Show ${plant.name}`);
  card.textContent = plant.name;
  card.addEventListener('click', () => select(index + offset));
  return card;
}

function mainCard(plant, animate) {
  const card = document.createElement('article');
  card.className = 'rolodex-card current';
  card.dataset.offset = 0;
  if (animate) card.classList.add('flip');

  const image = document.createElement('div');
  image.className = 'plant-image';
  if (plant.imageUrl) {
    const img = document.createElement('img');
    img.src = plant.imageUrl;
    img.alt = plant.name;
    image.append(img);
  } else {
    image.textContent = 'No image';
  }

  const body = document.createElement('div');
  body.className = 'plant-body';
  const title = document.createElement('h2');
  title.textContent = plant.name;
  body.append(title);

  const meta = [plant.scientificName, plant.family && `Family: ${plant.family}`].filter(Boolean);
  const lines = [
    meta.join(' \u00b7 '),
    plant.description,
    plant.forests.length && `Found in: ${plant.forests.join(', ')}`,
  ].filter(Boolean);
  for (const line of lines) {
    const paragraph = document.createElement('p');
    paragraph.className = 'details';
    paragraph.textContent = line;
    body.append(paragraph);
  }

  card.append(image, body);
  return card;
}

function render(animate = false) {
  const hasPlants = filtered.length > 0;
  noResultsEl.hidden = hasPlants;
  rolodexEl.hidden = !hasPlants;
  previousBtn.disabled = !hasPlants || index === 0;
  nextBtn.disabled = !hasPlants || index === filtered.length - 1;
  positionEl.textContent = hasPlants ? `Card ${index + 1} of ${filtered.length}` : '';
  renderLetterTabs();
  if (!hasPlants) return;

  rolodexEl.replaceChildren();
  for (let offset = -VISIBLE_SIDE_CARDS; offset <= VISIBLE_SIDE_CARDS; offset++) {
    const plant = filtered[index + offset];
    if (!plant) continue;
    rolodexEl.append(offset === 0 ? mainCard(plant, animate) : sideCard(plant, offset));
  }
}

searchInput.addEventListener('input', applySearch);
previousBtn.addEventListener('click', () => select(index - 1));
nextBtn.addEventListener('click', () => select(index + 1));

rolodexEl.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  select(index + (event.key === 'ArrowDown' ? 1 : -1));
});

// Scrolling over the rolodex flips cards, but only when it won't fight with normal page scrolling.
let lastWheel = 0;
rolodexEl.addEventListener('wheel', (event) => {
  if (!event.shiftKey && !event.ctrlKey && document.activeElement !== rolodexEl) return;
  event.preventDefault();
  const now = Date.now();
  if (now - lastWheel < 150) return;
  lastWheel = now;
  select(index + (event.deltaY > 0 ? 1 : -1));
}, { passive: false });

async function init() {
  loadStatusEl.textContent = 'Loading plants...';
  try {
    const cloudEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
    plants = cloudEnabled ? await loadFromCloud() : loadLocal();
  } catch (error) {
    console.error(error);
    loadStatusEl.textContent = 'Could not load plants. Check your connection and reload the page.';
    loadStatusEl.classList.add('error');
    return;
  }
  plants.sort((a, b) => a.name.localeCompare(b.name));
  filtered = plants;
  loadStatusEl.textContent = plants.length ? '' : 'No plants yet. Add forests and plants in the Forest Database.';
  browserEl.hidden = !plants.length;
  render();
}

init();
