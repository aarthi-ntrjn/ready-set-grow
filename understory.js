// Identify the missing understory: pick a forest, upload photos of the forest floor, and compare the plants
// the model can see with the plants the forest is supposed to have.

const forestSelect = document.getElementById('forest-select');
const forestInfoEl = document.getElementById('forest-info');
const photoInput = document.getElementById('photos');
const thumbsEl = document.getElementById('thumbs');
const beforeInput = document.getElementById('before-photo');
const beforeThumbEl = document.getElementById('before-thumb');
const analyzeBtn = document.getElementById('analyze');
const statusEl = document.getElementById('analyze-status');
const resultsEl = document.getElementById('results');
const modelNoticeEl = document.getElementById('model-notice');

const MAX_PHOTOS = 12;

let forestPlants = [];
let forestReady = false;
let photos = [];
let beforePhoto = null;
let modelPromise = null;
let analyzing = false;

// ---- Forest and plant data (same Supabase tables as the Forest Database page) ----

const cloudEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function authHeaders() {
  const headers = { apikey: SUPABASE_ANON_KEY };
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  return headers;
}

async function api(path) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: authHeaders() });
  if (!response.ok) throw new Error(`GET ${path} failed: ${response.status}`);
  return response.json();
}

function localData() {
  try {
    return JSON.parse(localStorage.getItem('ready-set-grow-data')) || { forests: [], plants: [] };
  } catch {
    return { forests: [], plants: [] };
  }
}

async function loadForests() {
  if (cloudEnabled) return api('forests?select=id,name&order=name');
  return localData().forests.map(({ id, name }) => ({ id, name }));
}

async function loadForestPlants(forestId) {
  if (cloudEnabled) {
    const rows = await api(
      `forest_plants?select=plants(id,name,scientific_name,family,image_url)&forest_id=eq.${encodeURIComponent(forestId)}`
    );
    return rows.map((row) => row.plants).filter(Boolean);
  }
  const data = localData();
  const forest = data.forests.find((item) => item.id === forestId);
  if (!forest) return [];
  return forest.plantIds
    .map((id) => data.plants.find((plant) => plant.id === id))
    .filter(Boolean)
    .map((plant) => ({
      id: plant.id,
      name: plant.name,
      scientific_name: plant.scientificName,
      family: plant.family,
      image_url: plant.imageUrl,
    }));
}

// ---- Matching model classes to a forest's plants ----

const norm = (text) =>
  (text || '').toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const classScientific = new Map(
  Object.entries(MODEL_CONFIG.classScientific).map(([label, scientific]) => [norm(label), norm(scientific)])
);

function labelMatchesPlant(label, plant) {
  const text = norm(label);
  const scientific = norm(plant.scientific_name);
  if (text === norm(plant.name) || (scientific && text === scientific)) return true;
  if (scientific && classScientific.get(text) === scientific) return true;
  const genus = text.match(/^([a-z]+) spp$/);
  return Boolean(genus && scientific.startsWith(`${genus[1]} `));
}

// ---- Photos ----

function renderThumbs() {
  thumbsEl.replaceChildren();
  photos.forEach((photo, index) => {
    const item = document.createElement('li');
    item.className = 'thumb';

    const img = document.createElement('img');
    img.src = photo.url;
    img.alt = `Photo ${index + 1}: ${photo.file.name}`;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'thumb-remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove photo ${index + 1}`);
    remove.addEventListener('click', () => {
      URL.revokeObjectURL(photo.url);
      photos = photos.filter((other) => other !== photo);
      renderThumbs();
      updateControls();
    });

    item.append(img, remove);
    thumbsEl.append(item);
  });
}

photoInput.addEventListener('change', () => {
  const files = [...photoInput.files].filter((file) => file.type.startsWith('image/'));
  const room = MAX_PHOTOS - photos.length;
  for (const file of files.slice(0, room)) photos.push({ file, url: URL.createObjectURL(file) });
  statusEl.textContent = files.length > room ? `Only ${MAX_PHOTOS} photos can be checked at once.` : '';
  photoInput.value = '';
  renderThumbs();
  updateControls();
});

function updateControls() {
  analyzeBtn.disabled = analyzing || !forestReady || photos.length === 0;
}

// ---- Before image (optional) ----

function renderBeforeThumb() {
  beforeThumbEl.replaceChildren();
  if (!beforePhoto) return;
  const item = document.createElement('li');
  item.className = 'thumb';

  const img = document.createElement('img');
  img.src = beforePhoto.url;
  img.alt = `Before image: ${beforePhoto.file.name}`;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'thumb-remove';
  remove.textContent = 'Remove';
  remove.setAttribute('aria-label', 'Remove the before image');
  remove.addEventListener('click', () => {
    URL.revokeObjectURL(beforePhoto.url);
    beforePhoto = null;
    renderBeforeThumb();
  });

  item.append(img, remove);
  beforeThumbEl.append(item);
}

beforeInput.addEventListener('change', () => {
  const file = [...beforeInput.files].find((candidate) => candidate.type.startsWith('image/'));
  beforeInput.value = '';
  if (!file) return;
  if (beforePhoto) URL.revokeObjectURL(beforePhoto.url);
  beforePhoto = { file, url: URL.createObjectURL(file) };
  renderBeforeThumb();
});

// ---- Forest picker ----

forestSelect.addEventListener('change', async () => {
  resultsEl.replaceChildren();
  statusEl.textContent = '';
  forestReady = false;
  forestPlants = [];
  updateControls();
  if (!forestSelect.value) {
    forestInfoEl.textContent = '';
    return;
  }
  forestInfoEl.textContent = 'Loading this forest\u2019s plants...';
  const chosen = forestSelect.value;
  try {
    const plants = await loadForestPlants(chosen);
    if (forestSelect.value !== chosen) return;
    forestPlants = plants;
    forestInfoEl.textContent = plants.length
      ? `${plants.length} understory ${plants.length === 1 ? 'plant is' : 'plants are'} listed for this forest.`
      : 'No plants are listed for this forest yet, so there is nothing to compare. Add some on the Forest Database page.';
    forestReady = plants.length > 0;
  } catch (error) {
    console.error(error);
    forestInfoEl.textContent = 'Could not load this forest\u2019s plants. Check your connection and try again.';
  }
  updateControls();
});

// ---- The model ----

function getModel() {
  if (!modelPromise) {
    if (typeof tmImage === 'undefined') {
      modelPromise = Promise.reject(new Error('The model library did not load.'));
    } else {
      modelPromise = tmImage.load(`${MODEL_CONFIG.url}model.json`, `${MODEL_CONFIG.url}metadata.json`);
    }
    modelPromise.catch(() => {
      modelPromise = null; // let a later click try again
    });
  }
  return modelPromise;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read that image.'));
    img.src = url;
  });
}

async function analyze() {
  analyzing = true;
  updateControls();
  resultsEl.replaceChildren();
  modelNoticeEl.hidden = true;

  try {
    statusEl.textContent = 'Loading the plant model...';
    const model = await getModel();

    const best = new Map(); // class name -> { probability, photo }
    let skipped = 0;
    for (let index = 0; index < photos.length; index++) {
      statusEl.textContent = `Checking photo ${index + 1} of ${photos.length}...`;
      let img;
      try {
        img = await loadImage(photos[index].url);
      } catch {
        skipped++;
        continue;
      }
      for (const { className, probability } of await model.predict(img)) {
        const seen = best.get(className);
        if (!seen || probability > seen.probability) best.set(className, { probability, photo: index + 1 });
      }
    }

    if (best.size === 0) {
      statusEl.textContent = 'None of the photos could be read. Try different images.';
      return;
    }

    let beforeBest = null; // class name -> probability, only when a before image was given
    let beforeSkipped = false;
    if (beforePhoto) {
      statusEl.textContent = 'Checking the before image...';
      try {
        const img = await loadImage(beforePhoto.url);
        beforeBest = new Map((await model.predict(img)).map(({ className, probability }) => [className, probability]));
      } catch {
        beforeSkipped = true;
      }
    }

    showResults(best, beforeBest);
    const notes = [];
    if (skipped) notes.push(`${skipped} ${skipped === 1 ? 'photo' : 'photos'} could not be read and ${skipped === 1 ? 'was' : 'were'} skipped`);
    if (beforeSkipped) notes.push('the before image could not be read');
    statusEl.textContent = notes.length ? `Done. ${notes.join(', and ')}.` : 'Done.';
  } catch (error) {
    console.error(error);
    statusEl.textContent = '';
    modelNoticeEl.textContent =
      'The plant model could not be loaded or run. Check your connection, then reload the page and try again.';
    modelNoticeEl.hidden = false;
  } finally {
    analyzing = false;
    updateControls();
  }
}

// ---- Results ----

function listSection(title, items, emptyText) {
  const section = document.createElement('section');
  section.className = 'result-group';
  const heading = document.createElement('h3');
  heading.textContent = `${title} (${items.length})`;
  section.append(heading);

  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'details';
    empty.textContent = emptyText;
    section.append(empty);
    return section;
  }

  const list = document.createElement('ul');
  list.className = 'result-list';
  for (const item of items) {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = item.name;
    row.append(name);
    if (item.detail) row.append(document.createTextNode(` \u2013 ${item.detail}`));
    list.append(row);
  }
  section.append(list);
  return section;
}

function showResults(best, beforeBest) {
  const threshold = MODEL_CONFIG.threshold;
  const labels = [...best.keys()];
  const detected = labels.filter((label) => best.get(label).probability >= threshold);
  const beforeDetected = beforeBest ? [...beforeBest.keys()].filter((label) => beforeBest.get(label) >= threshold) : [];

  const percent = (label) => `${Math.round(best.get(label).probability * 100)}% sure, photo ${best.get(label).photo}`;
  const present = [];
  const presentPlantIds = new Set();
  for (const label of detected) {
    const plant = forestPlants.find((candidate) => labelMatchesPlant(label, candidate));
    if (plant) presentPlantIds.add(plant.id);
    const scientific = plant && plant.scientific_name ? ` (${plant.scientific_name})` : '';
    present.push({
      name: plant ? plant.name : label,
      detail: `${percent(label)}${scientific}${plant ? '' : ' \u2013 not on this forest\u2019s plant list'}`,
    });
  }

  const missing = [];
  const uncheckable = [];
  for (const plant of forestPlants) {
    if (presentPlantIds.has(plant.id)) continue;
    const classes = labels.filter((label) => labelMatchesPlant(label, plant));
    if (!classes.length) {
      uncheckable.push(plant.name);
      continue;
    }
    const top = classes.reduce((a, b) => (best.get(a).probability >= best.get(b).probability ? a : b));
    const seenBefore = beforeDetected.some((label) => labelMatchesPlant(label, plant));
    missing.push({
      name: plant.name,
      detail: `${seenBefore ? 'was visible in the before image; ' : ''}closest match was ${Math.round(best.get(top).probability * 100)}% sure, below the ${Math.round(threshold * 100)}% needed${plant.scientific_name ? ` (${plant.scientific_name})` : ''}`,
    });
  }

  const lost = [];
  if (beforeBest) {
    for (const label of beforeDetected) {
      if (detected.includes(label)) continue;
      const plant = forestPlants.find((candidate) => labelMatchesPlant(label, candidate));
      if (plant && presentPlantIds.has(plant.id)) continue;
      const scientific = plant && plant.scientific_name ? ` (${plant.scientific_name})` : '';
      lost.push({
        name: plant ? plant.name : label,
        detail: `${Math.round(beforeBest.get(label) * 100)}% sure in the before image${scientific}`,
      });
    }
  }

  const groups = [
    listSection('Present understory', present, 'The model did not spot any of the plants it knows in these photos.'),
    listSection(
      'Missing understory',
      missing,
      'Every plant this forest should have, that the model knows, showed up in your photos.'
    ),
  ];
  if (beforeBest) {
    groups.push(
      listSection('Seen in the before image but not now', lost, 'Nothing the model spotted in the before image is gone from your photos.')
    );
  }
  resultsEl.replaceChildren(...groups);

  if (uncheckable.length) {
    const note = document.createElement('details');
    note.className = 'result-note';
    const summary = document.createElement('summary');
    summary.textContent = `${uncheckable.length} ${uncheckable.length === 1 ? 'plant' : 'plants'} the model can\u2019t check yet`;
    const text = document.createElement('p');
    text.textContent = `${uncheckable.join(', ')}. The model hasn\u2019t been trained on these, so they aren\u2019t counted as present or missing.`;
    note.append(summary, text);
    resultsEl.append(note);
  }
}

analyzeBtn.addEventListener('click', analyze);

// ---- Start ----

async function init() {
  try {
    const forests = await loadForests();
    forestSelect.replaceChildren(new Option(forests.length ? 'Choose a forest...' : 'No forests yet', ''));
    for (const forest of forests) forestSelect.append(new Option(forest.name, forest.id));
    forestSelect.disabled = forests.length === 0;
  } catch (error) {
    console.error(error);
    forestSelect.replaceChildren(new Option('Could not load forests', ''));
    forestInfoEl.textContent = 'Could not load the forests. Check your connection and reload the page.';
  }
}

init();
