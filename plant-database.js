const DATA_KEY = 'ready-set-grow-data';

const loadStatusEl = document.getElementById('load-status');
const browserEl = document.getElementById('plant-browser');
const searchInput = document.getElementById('plant-search');
const letterTabsEl = document.getElementById('letter-tabs');
const countEl = document.getElementById('card-count');
const cardsEl = document.getElementById('plant-cards');
const noResultsEl = document.getElementById('no-results');

// Each plant is { id, name, scientificName, family, description, imageUrl, forests: [forest names] }.
let plants = [];
let filtered = [];
// The selected letter tab; '' shows every plant that matches the search.
let letter = '';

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
  const query = searchInput.value.trim().toLowerCase();
  filtered = query ? plants.filter((plant) => matches(plant, query)) : plants;
  // Search results show together; clearing the search returns to the first letter.
  letter = query || !plants.length ? '' : letterOf(plants[0]);
  render();
}

function selectLetter(newLetter) {
  letter = newLetter;
  render();
}

function renderLetterTabs() {
  const available = new Set(filtered.map(letterOf));
  letterTabsEl.replaceChildren();

  const addTab = (label, value, enabled) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = label;
    tab.disabled = !enabled;
    if (value === letter) tab.setAttribute('aria-current', 'true');
    tab.addEventListener('click', () => selectLetter(value));
    letterTabsEl.append(tab);
  };

  addTab('All', '', filtered.length > 0);
  for (let code = 65; code <= 90; code++) {
    const value = String.fromCharCode(code);
    addTab(value, value, available.has(value));
  }
}

function plantCard(plant) {
  const card = document.createElement('article');
  card.className = 'plant-card';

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

function render() {
  // A letter with no matches after a search falls back to showing everything that matches.
  if (letter && !filtered.some((plant) => letterOf(plant) === letter)) letter = '';
  const shown = letter ? filtered.filter((plant) => letterOf(plant) === letter) : filtered;

  noResultsEl.hidden = filtered.length > 0;
  cardsEl.hidden = shown.length === 0;
  countEl.textContent = shown.length
    ? `${shown.length} ${shown.length === 1 ? 'plant' : 'plants'}${letter ? ` starting with ${letter}` : ''}`
    : '';
  renderLetterTabs();
  cardsEl.replaceChildren(...shown.map(plantCard));
}

searchInput.addEventListener('input', applySearch);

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
  letter = plants.length ? letterOf(plants[0]) : '';
  loadStatusEl.textContent = plants.length ? '' : 'No plants yet. Add forests and plants in the Forest Database.';
  browserEl.hidden = !plants.length;
  render();
}

init();
