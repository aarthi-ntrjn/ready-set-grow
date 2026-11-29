const LEGACY_KEY = 'ready-set-grow-forests';
const DATA_KEY = 'ready-set-grow-data';
const SEEDED_KEY = 'ready-set-grow-seeded';

// Plants are shared: each plant exists once in `plants`, and forests link to it by id.
const data = { forests: [], plants: [] };

function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    return (c === 'x' ? r : (r & 3) | 8).toString(16);
  });
}

const plantById = (id) => data.plants.find((plant) => plant.id === id);

// Finds an existing plant by scientific name, or by common name when either side has no scientific name.
function findMatch(name, scientificName) {
  const common = name.trim().toLowerCase();
  const scientific = (scientificName || '').trim().toLowerCase();
  return (
    (scientific && data.plants.find((plant) => plant.scientificName.toLowerCase() === scientific)) ||
    data.plants.find(
      (plant) => plant.name.toLowerCase() === common && (!scientific || !plant.scientificName)
    ) ||
    null
  );
}

// Adds forests in the older format (plants nested inside each forest), sharing plants that already exist.
function importLegacyForests(legacyForests) {
  for (const legacy of legacyForests) {
    if (data.forests.some((forest) => forest.name === legacy.name)) continue;

    const plantIds = [];
    for (const raw of legacy.plants) {
      const plant = typeof raw === 'string' ? { name: raw } : raw;
      let match = findMatch(plant.name, plant.scientificName);
      if (!match) {
        match = {
          id: newId(),
          name: plant.name,
          scientificName: plant.scientificName || '',
          family: plant.family || '',
          description: plant.description || '',
          imageUrl: plant.imageUrl || '',
          imageChecked: Boolean(plant.imageChecked),
        };
        data.plants.push(match);
      }
      if (!plantIds.includes(match.id)) plantIds.push(match.id);
    }

    data.forests.push({
      id: newId(),
      name: legacy.name,
      location: legacy.location || '',
      description: legacy.description || '',
      plantIds,
    });
  }
}

const forestsEl = document.getElementById('forests');
const emptyMessageEl = document.getElementById('empty-message');
const addForestForm = document.getElementById('add-forest');
const searchBox = document.getElementById('search-box');
const searchInput = document.getElementById('search');
const syncStatusEl = document.getElementById('sync-status');

function setSyncStatus(text, isError = false) {
  syncStatusEl.textContent = text;
  syncStatusEl.classList.toggle('error', isError);
}

// Data is stored in Supabase once supabase-config.js has a key; otherwise in this browser.
const cloudEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// ---- Cloud storage (Supabase REST API) ----

function authHeaders() {
  const headers = { apikey: SUPABASE_ANON_KEY };
  // Legacy anon keys are JWTs and are also sent as a bearer token; newer publishable keys are not.
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  return headers;
}

async function api(path, { method = 'GET', body, prefer } = {}) {
  const headers = authHeaders();
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${method} ${path} failed: ${response.status} ${await response.text()}`);
  return method === 'GET' ? response.json() : null;
}

const forestRow = (forest) => ({
  id: forest.id,
  name: forest.name,
  location: forest.location,
  description: forest.description,
});

const plantRow = (plant) => ({
  id: plant.id,
  name: plant.name,
  scientific_name: plant.scientificName,
  family: plant.family,
  description: plant.description,
  image_url: plant.imageUrl,
  image_checked: Boolean(plant.imageChecked),
});

const linkKey = (forestId, plantId) => `${forestId}|${plantId}`;

function takeSnapshot() {
  const snapshot = { forests: new Map(), plants: new Map(), links: new Set() };
  for (const forest of data.forests) {
    snapshot.forests.set(forest.id, JSON.stringify(forestRow(forest)));
    for (const plantId of forest.plantIds) snapshot.links.add(linkKey(forest.id, plantId));
  }
  for (const plant of data.plants) snapshot.plants.set(plant.id, JSON.stringify(plantRow(plant)));
  return snapshot;
}

// What the cloud is known to hold; each save sends only the difference.
let synced = takeSnapshot();
let syncQueue = Promise.resolve();

async function syncToCloud() {
  const current = takeSnapshot();
  const upsert = (map, previous) =>
    [...map].filter(([id, json]) => previous.get(id) !== json).map(([, json]) => JSON.parse(json));
  const changedForests = upsert(current.forests, synced.forests);
  const changedPlants = upsert(current.plants, synced.plants);
  const addedLinks = [...current.links].filter((key) => !synced.links.has(key));
  const removedLinks = [...synced.links].filter(
    (key) => !current.links.has(key) && current.forests.has(key.split('|')[0])
  );
  const removedForests = [...synced.forests.keys()].filter((id) => !current.forests.has(id));
  const removedPlants = [...synced.plants.keys()].filter((id) => !current.plants.has(id));

  if (!(changedForests.length || changedPlants.length || addedLinks.length || removedLinks.length ||
      removedForests.length || removedPlants.length)) {
    return;
  }

  setSyncStatus('Saving...');
  try {
    if (changedForests.length) {
      await api('forests?on_conflict=id', {
        method: 'POST', body: changedForests, prefer: 'resolution=merge-duplicates,return=minimal',
      });
    }
    if (changedPlants.length) {
      await api('plants?on_conflict=id', {
        method: 'POST', body: changedPlants, prefer: 'resolution=merge-duplicates,return=minimal',
      });
    }
    if (addedLinks.length) {
      await api('forest_plants?on_conflict=forest_id,plant_id', {
        method: 'POST',
        body: addedLinks.map((key) => {
          const [forest_id, plant_id] = key.split('|');
          return { forest_id, plant_id };
        }),
        prefer: 'resolution=ignore-duplicates,return=minimal',
      });
    }
    for (const key of removedLinks) {
      const [forestId, plantId] = key.split('|');
      await api(`forest_plants?forest_id=eq.${forestId}&plant_id=eq.${plantId}`, { method: 'DELETE' });
    }
    if (removedForests.length) await api(`forests?id=in.(${removedForests.join(',')})`, { method: 'DELETE' });
    if (removedPlants.length) await api(`plants?id=in.(${removedPlants.join(',')})`, { method: 'DELETE' });
    synced = current;
    setSyncStatus('All changes saved.');
  } catch (error) {
    console.error(error);
    setSyncStatus('Could not save to the cloud. It will retry with your next change.', true);
  }
}

async function loadFromCloud() {
  const [forests, plants, links] = await Promise.all([
    api('forests?select=*&order=created_at'),
    api('plants?select=*'),
    api('forest_plants?select=*'),
  ]);

  data.plants = plants.map((plant) => ({
    id: plant.id,
    name: plant.name,
    scientificName: plant.scientific_name,
    family: plant.family,
    description: plant.description,
    imageUrl: plant.image_url,
    imageChecked: plant.image_checked,
  }));
  data.forests = forests.map((forest) => ({
    id: forest.id,
    name: forest.name,
    location: forest.location,
    description: forest.description,
    plantIds: links
      .filter((link) => link.forest_id === forest.id)
      .map((link) => link.plant_id)
      .filter(plantById)
      .sort((a, b) => plantById(a).name.localeCompare(plantById(b).name)),
  }));
  synced = takeSnapshot();

  // An empty cloud database is filled once with this browser's forests and the sample forests.
  if (!data.forests.length && !data.plants.length) {
    const local = JSON.parse(localStorage.getItem(DATA_KEY) || 'null');
    if (local) {
      importLegacyForests(
        local.forests.map((forest) => ({
          ...forest,
          plants: forest.plantIds.map((id) => local.plants.find((plant) => plant.id === id)).filter(Boolean),
        }))
      );
    } else {
      importLegacyForests(JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]'));
    }
    importLegacyForests(SEED_FORESTS);
    save();
  }
}

// ---- Storage used by the rest of the page ----

function save() {
  if (cloudEnabled) syncQueue = syncQueue.then(syncToCloud);
  else localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function loadLocal() {
  const storedData = localStorage.getItem(DATA_KEY);
  if (storedData) {
    Object.assign(data, JSON.parse(storedData));
  } else {
    importLegacyForests(JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]'));
    save();
  }

  // Each sample forest is offered once; forests you delete afterwards stay deleted.
  let offeredSeeds = [];
  try {
    offeredSeeds = JSON.parse(localStorage.getItem(SEEDED_KEY)) || [];
  } catch {
    // An unreadable or older flag just means the samples are offered again.
  }
  if (!Array.isArray(offeredSeeds)) offeredSeeds = [];
  const newSeeds = SEED_FORESTS.filter((seed) => !offeredSeeds.includes(seed.name));
  if (newSeeds.length) {
    importLegacyForests(newSeeds);
    localStorage.setItem(SEEDED_KEY, JSON.stringify([...offeredSeeds, ...newSeeds.map((seed) => seed.name)]));
    save();
  }
}

// Uploaded images go to the cloud's image bucket, or are embedded in the page data when running locally.
async function uploadImage(blob) {
  const name = `${newId()}.jpg`;
  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/plant-images/${name}`, {
    method: 'POST',
    headers: { ...authHeaders(), 'Content-Type': 'image/jpeg' },
    body: blob,
  });
  if (!response.ok) throw new Error(`Image upload failed: ${response.status}`);
  return `${SUPABASE_URL}/storage/v1/object/public/plant-images/${name}`;
}

// A plant that no forest uses any more is removed from the database.
function removeUnusedPlants() {
  data.plants = data.plants.filter((plant) => data.forests.some((forest) => forest.plantIds.includes(plant.id)));
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) return null;
  return response.json();
}

async function wikipediaSummary(title) {
  const summary = await fetchJson(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
  );
  return summary && summary.type === 'standard' ? summary : null;
}

async function gbifPlant(name) {
  const match = await fetchJson(
    `https://api.gbif.org/v1/species/match?kingdom=Plantae&name=${encodeURIComponent(name)}`
  );
  return match && match.kingdom === 'Plantae' && match.rank !== 'KINGDOM' && match.family ? match : null;
}

// The Wikipedia page's Wikidata entry gives the scientific name, even when the page title is a common name.
async function wikidataTaxonName(qid) {
  if (!qid) return null;
  const data = await fetchJson(
    `https://www.wikidata.org/w/api.php?action=wbgetclaims&format=json&origin=*&entity=${qid}&property=P225`
  );
  const claim = data && data.claims && data.claims.P225 && data.claims.P225[0];
  return (claim && claim.mainsnak.datavalue && claim.mainsnak.datavalue.value) || null;
}

// Looks up a plant by common or scientific name; returns null if nothing is found.
async function lookupPlant(name) {
  let summary = await wikipediaSummary(name);
  if (!summary) {
    const search = await fetchJson(
      'https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=1' +
        `&srsearch=${encodeURIComponent(`${name} plant`)}`
    );
    const title = search && search.query && search.query.search[0] && search.query.search[0].title;
    summary = title ? await wikipediaSummary(title) : null;
  }

  if (summary) {
    const taxonName = await wikidataTaxonName(summary.wikibase_item);
    const match = (taxonName && (await gbifPlant(taxonName))) || (await gbifPlant(summary.title));
    if (match) {
      return {
        scientificName: match.canonicalName || match.scientificName,
        family: match.family,
        description: summary.extract,
        imageUrl: (summary.thumbnail && summary.thumbnail.source) || '',
      };
    }
  }

  const match = await gbifPlant(name);
  return match
    ? {
        scientificName: match.canonicalName || match.scientificName,
        family: match.family,
        description: '',
        imageUrl: '',
      }
    : null;
}

function button(text, className, ariaLabel) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = text;
  el.className = className;
  el.setAttribute('aria-label', ariaLabel);
  return el;
}

// Builds a name with Edit and Delete buttons; Edit swaps the name for an input.
// With showName false the name is left out because it is already shown nearby.
function nameRow(container, name, kind, onRename, onDelete, deleteText = 'Delete', showName = true) {
  container.replaceChildren();

  const nameEl = document.createElement('span');
  nameEl.className = 'name';
  nameEl.textContent = name;

  const editBtn = button('Edit', 'secondary', `Edit ${kind} ${name}`);
  const deleteBtn = button(deleteText, 'danger', `${deleteText} ${kind} ${name}`);

  editBtn.addEventListener('click', () => {
    const form = document.createElement('form');
    form.className = 'edit-form';

    const input = document.createElement('input');
    input.type = 'text';
    input.required = true;
    input.value = name;
    input.setAttribute('aria-label', `New name for ${kind} ${name}`);

    const saveBtn = document.createElement('button');
    saveBtn.type = 'submit';
    saveBtn.textContent = 'Save';

    const cancelBtn = button('Cancel', 'secondary', `Cancel editing ${kind} ${name}`);
    cancelBtn.addEventListener('click', () =>
      nameRow(container, name, kind, onRename, onDelete, deleteText, showName)
    );

    form.append(input, saveBtn, cancelBtn);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const newName = input.value.trim();
      if (newName) onRename(newName);
    });

    container.replaceChildren(form);
    input.focus();
    input.select();
  });

  deleteBtn.addEventListener('click', onDelete);

  container.append(...(showName ? [nameEl] : []), editBtn, deleteBtn);
}

// Shows the plant's image; plants saved without one get a lookup the first time they're displayed.
function plantImage(plant) {
  const wrapper = document.createElement('div');
  wrapper.className = 'plant-image';

  function show() {
    wrapper.replaceChildren();
    if (plant.imageUrl) {
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.src = plant.imageUrl;
      img.alt = plant.name;
      wrapper.append(img);
    } else {
      wrapper.textContent = 'No image';
    }
  }

  show();

  if (!plant.imageUrl && !plant.imageChecked) {
    lookupPlant(plant.name)
      .then((details) => details && details.imageUrl)
      .catch(() => '')
      .then((imageUrl) => {
        if (plant.imageUrl || plant.imageChecked) return;
        plant.imageUrl = imageUrl || '';
        plant.imageChecked = true;
        save();
        show();
      });
  }

  return wrapper;
}

// Scales an image file down, then stores it (cloud bucket, or embedded in local data) and returns its URL.
async function fileToImageUrl(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 480 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  if (!cloudEnabled) return canvas.toDataURL('image/jpeg', 0.85);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  return uploadImage(blob);
}

function detailsForm(plant, idPrefix, onDone) {
  const form = document.createElement('form');
  form.className = 'plant-form';

  const shareNote = document.createElement('p');
  shareNote.className = 'status';
  shareNote.textContent = 'Changes apply in every forest that includes this plant.';

  const scientificInput = document.createElement('input');
  scientificInput.type = 'text';
  scientificInput.value = plant.scientificName;

  const familyInput = document.createElement('input');
  familyInput.type = 'text';
  familyInput.value = plant.family;

  const descriptionInput = document.createElement('textarea');
  descriptionInput.rows = 3;
  descriptionInput.value = plant.description;

  let imageUrl = plant.imageUrl;
  const preview = document.createElement('div');
  preview.className = 'plant-image';
  function showPreview() {
    preview.replaceChildren();
    if (imageUrl) {
      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = plant.name;
      preview.append(img);
    } else {
      preview.textContent = 'No image';
    }
  }
  showPreview();

  const urlInput = document.createElement('input');
  urlInput.type = 'text';
  urlInput.placeholder = 'https://...';
  urlInput.value = imageUrl.startsWith('data:') ? '' : imageUrl;
  urlInput.addEventListener('input', () => {
    imageUrl = urlInput.value.trim();
    showPreview();
  });

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;
    try {
      imageUrl = await fileToImageUrl(file);
      urlInput.value = '';
      showPreview();
    } catch {
      imageStatus.textContent = 'That image could not be used.';
    }
  });

  const removeBtn = button('Remove image', 'secondary', `Remove image for ${plant.name}`);
  removeBtn.addEventListener('click', () => {
    imageUrl = '';
    urlInput.value = '';
    fileInput.value = '';
    showPreview();
  });

  const imageStatus = document.createElement('p');
  imageStatus.className = 'status';
  imageStatus.setAttribute('role', 'status');

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.textContent = 'Save details';

  const cancelBtn = button('Cancel', 'secondary', `Cancel editing details for ${plant.name}`);
  cancelBtn.addEventListener('click', () => onDone(false));

  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.append(saveBtn, cancelBtn);

  form.append(
    shareNote,
    field(`${idPrefix}-scientific`, 'Scientific name', scientificInput),
    field(`${idPrefix}-family`, 'Family', familyInput),
    field(`${idPrefix}-description`, 'Description', descriptionInput),
    preview,
    field(`${idPrefix}-image-url`, 'Image URL', urlInput),
    field(`${idPrefix}-image-file`, 'Or upload an image', fileInput),
    removeBtn,
    imageStatus,
    actions
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    plant.scientificName = scientificInput.value.trim();
    plant.family = familyInput.value.trim();
    plant.description = descriptionInput.value.trim();
    plant.imageUrl = imageUrl;
    plant.imageChecked = true;
    save();
    onDone(true);
  });

  return form;
}

function plantItem(forest, plant, forestIndex, plantIndex) {
  const item = document.createElement('li');
  item.className = 'plant';

  const body = document.createElement('div');
  body.className = 'plant-body';

  const row = document.createElement('div');
  row.className = 'row';
  nameRow(
    row,
    plant.name,
    'plant',
    (newName) => {
      plant.name = newName;
      save();
      render();
    },
    () => {
      forest.plantIds = forest.plantIds.filter((id) => id !== plant.id);
      removeUnusedPlants();
      save();
      render();
    },
    'Remove'
  );
  body.append(row);

  const info = document.createElement('div');
  info.className = 'plant-info';
  function showInfo() {
    info.replaceChildren();

    const details = [plant.scientificName, plant.family && `Family: ${plant.family}`].filter(Boolean);
    if (details.length) {
      const meta = document.createElement('p');
      meta.className = 'details';
      meta.textContent = details.join(' \u00b7 ');
      info.append(meta);
    }
    if (plant.description) {
      const description = document.createElement('p');
      description.className = 'details';
      description.textContent = plant.description;
      info.append(description);
    }

    const otherForests = data.forests.filter((other) => other !== forest && other.plantIds.includes(plant.id));
    if (otherForests.length) {
      const also = document.createElement('p');
      also.className = 'details';
      also.textContent = `Also in: ${otherForests.map((other) => other.name).join(', ')}`;
      info.append(also);
    }

    const editBtn = button('Edit details', 'secondary', `Edit details for ${plant.name}`);
    editBtn.addEventListener('click', () => {
      info.replaceChildren(
        detailsForm(plant, `plant-details-${forestIndex}-${plantIndex}`, (saved) => {
          if (saved) render();
          else showInfo();
        })
      );
    });
    info.append(editBtn);
  }

  showInfo();
  body.append(info);

  item.append(plantImage(plant), body);
  return item;
}

function forestInfo(forest, forestIndex) {
  const info = document.createElement('div');
  info.className = 'forest-info';

  function showInfo() {
    info.replaceChildren();

    if (forest.location) {
      const location = document.createElement('p');
      location.className = 'details';
      location.textContent = `Location: ${forest.location}`;
      info.append(location);
    }
    if (forest.description) {
      const description = document.createElement('p');
      description.className = 'details';
      description.textContent = forest.description;
      info.append(description);
    }

    const editBtn = button('Edit details', 'secondary', `Edit details for forest ${forest.name}`);
    editBtn.addEventListener('click', () => {
      const form = document.createElement('form');
      form.className = 'plant-form';

      const locationInput = document.createElement('input');
      locationInput.type = 'text';
      locationInput.value = forest.location;

      const descriptionInput = document.createElement('textarea');
      descriptionInput.rows = 3;
      descriptionInput.value = forest.description;

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.textContent = 'Save details';

      const cancelBtn = button('Cancel', 'secondary', `Cancel editing details for forest ${forest.name}`);
      cancelBtn.addEventListener('click', showInfo);

      const actions = document.createElement('div');
      actions.className = 'actions';
      actions.append(saveBtn, cancelBtn);

      form.append(
        field(`forest-details-${forestIndex}-location`, 'Location', locationInput),
        field(`forest-details-${forestIndex}-description`, 'Description', descriptionInput),
        actions
      );
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        forest.location = locationInput.value.trim();
        forest.description = descriptionInput.value.trim();
        save();
        render();
      });

      info.replaceChildren(form);
    });
    info.append(editBtn);
  }

  showInfo();
  return info;
}

// ---- World map ----

const COORDS_KEY = 'ready-set-grow-coords';
const mapStatusEl = document.getElementById('map-status');
let coordsCache = {};
try {
  coordsCache = JSON.parse(localStorage.getItem(COORDS_KEY)) || {};
} catch {
  // An unreadable cache is simply rebuilt.
}

// Forests store only a text location, so coordinates are looked up by name: Wikipedia first, then OpenStreetMap.
async function findCoordinates(forest) {
  const summary = await wikipediaSummary(forest.name.replace(/ /g, '_')).catch(() => null);
  if (summary && summary.coordinates) return { lat: summary.coordinates.lat, lng: summary.coordinates.lon };

  for (const query of [`${forest.name}, ${forest.location}`, forest.name]) {
    const results = await fetchJson(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`
    ).catch(() => null);
    if (results && results[0]) return { lat: Number(results[0].lat), lng: Number(results[0].lon) };
  }
  return null;
}

let map = null;
let markerLayer = null;
let mapSignature = '';
let mapFitted = false;
let lookupRunning = false;

function openForestFromMap(forestId) {
  searchInput.value = '';
  openForests.add(forestId);
  render();
  const section = [...forestsEl.children].find((el) => el.dataset.id === forestId);
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Looks up forests that have no coordinates yet, one at a time to respect the geocoder's rate limit.
// It re-checks the list each time round, so forests added while it runs are picked up too.
async function fillMissingCoordinates() {
  if (lookupRunning) return;
  lookupRunning = true;
  const failed = new Set();
  try {
    for (;;) {
      const forest = data.forests.find((item) => !(item.name in coordsCache) && !failed.has(item.name));
      if (!forest) break;
      let coords = null;
      try {
        coords = await findCoordinates(forest);
      } catch {
        failed.add(forest.name);
        continue;
      }
      coordsCache[forest.name] = coords;
      localStorage.setItem(COORDS_KEY, JSON.stringify(coordsCache));
      updateMap();
      await new Promise((resolve) => setTimeout(resolve, 1100));
    }
  } finally {
    lookupRunning = false;
    mapStatusEl.textContent = '';
  }
}

function updateMap() {
  const mapEl = document.getElementById('map');
  if (typeof L === 'undefined' || !L.markerClusterGroup) {
    mapEl.hidden = true;
    mapStatusEl.textContent = 'The map could not be loaded. Check your connection and reload the page.';
    mapStatusEl.classList.add('error');
    return;
  }
  if (!map) {
    map = L.map(mapEl, { worldCopyJump: true, minZoom: 1 }).setView([20, 0], 1);
    // Esri tiles work from any page, including a local file, and need no key. OpenStreetMap's own tile
    // server blocks requests that send no Referer, which is what a page opened from disk does.
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, TomTom and the GIS User Community',
    }).addTo(map);
    markerLayer = L.markerClusterGroup({ maxClusterRadius: 40 }).addTo(map);
  }

  const pins = data.forests
    .map((forest) => ({ forest, coords: coordsCache[forest.name] }))
    .filter((pin) => pin.coords);
  const missing = data.forests.filter((forest) => !(forest.name in coordsCache)).length;
  mapStatusEl.classList.remove('error');
  mapStatusEl.textContent = missing && lookupRunning ? `Placing ${missing} more forests on the map...` : '';

  const signature = JSON.stringify(pins.map((pin) => [pin.forest.id, pin.forest.name, pin.coords]));
  if (signature !== mapSignature) {
    mapSignature = signature;
    markerLayer.clearLayers();
    for (const { forest, coords } of pins) {
      const popup = document.createElement('div');
      popup.className = 'map-popup';
      const title = document.createElement('strong');
      title.textContent = forest.name;
      const open = document.createElement('button');
      open.type = 'button';
      open.textContent = 'Show plants';
      open.addEventListener('click', () => openForestFromMap(forest.id));
      popup.append(title, document.createElement('br'), open);
      L.marker([coords.lat, coords.lng], { title: forest.name, alt: forest.name })
        .bindPopup(popup)
        .addTo(markerLayer);
    }
  }

  // Zoom to fit the pins once, after every forest has been looked up, so pins spread out as much as possible.
  const lookupsDone = data.forests.every((forest) => forest.name in coordsCache);
  if (lookupsDone && pins.length && !mapFitted) {
    mapFitted = true;
    map.fitBounds(L.latLngBounds(pins.map((pin) => [pin.coords.lat, pin.coords.lng])), { padding: [40, 40], maxZoom: 5 });
  }
  if (!lookupRunning && !lookupsDone) fillMissingCoordinates();
}

// Forests the user has expanded; they start collapsed and stay open across re-renders.
const openForests = new Set();

function render() {
  forestsEl.replaceChildren();
  updateMap();

  const query = searchInput.value.trim().toLowerCase();
  let shown = 0;

  data.forests.forEach((forest, index) => {
    const allPlants = forest.plantIds.map(plantById).filter(Boolean);
    const nameMatches = !query || forest.name.toLowerCase().includes(query);
    const matchingPlants = query
      ? allPlants.filter(
          (plant) => plant.name.toLowerCase().includes(query) || plant.scientificName.toLowerCase().includes(query)
        )
      : allPlants;
    if (!nameMatches && matchingPlants.length === 0) return;
    shown++;

    // A forest found only through its plants opens and lists just those plants.
    const plants = nameMatches ? allPlants : matchingPlants;
    const section = document.createElement('details');
    section.className = 'forest';
    section.dataset.id = forest.id;
    section.open = openForests.has(forest.id) || !nameMatches;

    const summary = document.createElement('summary');
    const title = document.createElement('h2');
    const nameEl = document.createElement('span');
    nameEl.className = 'name';
    nameEl.textContent = forest.name;
    title.append(nameEl);
    const count = document.createElement('span');
    count.className = 'count';
    count.textContent = `${allPlants.length} ${allPlants.length === 1 ? 'plant' : 'plants'}`;
    summary.append(title, count);
    summary.addEventListener('click', (event) => {
      event.preventDefault();
      section.open = !section.open;
      if (section.open) openForests.add(forest.id);
      else openForests.delete(forest.id);
    });
    section.append(summary);

    const body = document.createElement('div');
    body.className = 'forest-body';

    const actions = document.createElement('div');
    actions.className = 'row forest-actions';
    nameRow(
      actions,
      forest.name,
      'forest',
      (newName) => {
        forest.name = newName;
        save();
        render();
      },
      () => {
        const message = forest.plantIds.length
          ? `Delete ${forest.name}? Plants that are only in this forest will be deleted too.`
          : `Delete ${forest.name}?`;
        if (!confirm(message)) return;
        data.forests.splice(index, 1);
        openForests.delete(forest.id);
        removeUnusedPlants();
        save();
        render();
      },
      'Delete',
      false
    );
    body.append(actions, forestInfo(forest, index));

    if (!nameMatches) {
      const note = document.createElement('p');
      note.className = 'status';
      note.textContent = `Showing only plants that match "${searchInput.value.trim()}".`;
      body.append(note);
    }

    if (allPlants.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No plants yet.';
      body.append(empty);
    } else {
      const list = document.createElement('ul');
      list.className = 'plants';
      plants.forEach((plant, plantIndex) => {
        list.append(plantItem(forest, plant, index, plantIndex));
      });
      body.append(list);
    }

    body.append(plantForm(forest, index));
    section.append(body);

    forestsEl.append(section);
  });

  emptyMessageEl.textContent = data.forests.length ? 'No forests or plants match your search.' : 'No forests yet.';
  emptyMessageEl.hidden = shown > 0;
}

function field(id, labelText, control) {
  const wrapper = document.createElement('div');
  wrapper.className = 'field';
  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = labelText;
  control.id = id;
  wrapper.append(label, control);
  return wrapper;
}

function plantForm(forest, index) {
  const form = document.createElement('form');
  form.className = 'plant-form';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.required = true;

  // Suggests plants already in the database so they can be reused.
  const suggestions = document.createElement('datalist');
  suggestions.id = `plant-suggestions-${index}`;
  for (const plant of data.plants) {
    const option = document.createElement('option');
    option.value = plant.name;
    suggestions.append(option);
  }
  nameInput.setAttribute('list', suggestions.id);

  const scientificInput = document.createElement('input');
  scientificInput.type = 'text';

  const familyInput = document.createElement('input');
  familyInput.type = 'text';

  const descriptionInput = document.createElement('textarea');
  descriptionInput.rows = 3;

  const status = document.createElement('p');
  status.className = 'status';
  status.setAttribute('role', 'status');

  const addBtn = document.createElement('button');
  addBtn.type = 'submit';
  addBtn.textContent = 'Add plant';

  form.append(
    field(`plant-name-${index}`, `Add a plant to ${forest.name}`, nameInput),
    suggestions,
    status,
    field(`plant-scientific-${index}`, 'Scientific name', scientificInput),
    field(`plant-family-${index}`, 'Family', familyInput),
    field(`plant-description-${index}`, 'Description', descriptionInput),
    addBtn
  );

  // Fields still holding the last auto-filled value (not edited by the user) get replaced by new lookups.
  const controls = { scientificName: scientificInput, family: familyInput, description: descriptionInput };
  const autoFilled = { scientificName: '', family: '', description: '' };
  let imageUrl = '';
  function applyDetails(details) {
    imageUrl = (details && details.imageUrl) || '';
    for (const [key, control] of Object.entries(controls)) {
      if (control.value === autoFilled[key]) {
        autoFilled[key] = details ? details[key] : '';
        control.value = autoFilled[key];
      }
    }
  }

  // Details are auto-filled after typing pauses; later lookups replace earlier ones.
  // A plant already in the database is reused, so it appears in several forests as one shared plant.
  const sharedMessage = 'Already in the database. Adding it here shares the same plant with the other forests.';
  let timer;
  let lookupId = 0;
  nameInput.addEventListener('input', () => {
    clearTimeout(timer);
    const name = nameInput.value.trim();
    const id = ++lookupId;
    if (!name) {
      applyDetails(null);
      status.textContent = '';
      return;
    }
    const existing = findMatch(name, '');
    if (existing) {
      applyDetails(existing);
      status.textContent = sharedMessage;
      return;
    }
    status.textContent = 'Looking up details...';
    timer = setTimeout(async () => {
      let details = null;
      try {
        details = await lookupPlant(name);
      } catch {
        // Treated the same as no result.
      }
      if (id !== lookupId) return;
      const shared = details && findMatch(name, details.scientificName);
      applyDetails(shared || details);
      if (shared) status.textContent = sharedMessage;
      else if (details) status.textContent = 'Details filled in. You can edit them before adding.';
      else status.textContent = 'No details found. You can fill them in yourself.';
    }, 600);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;

    const existing = findMatch(name, scientificInput.value);
    if (existing) {
      if (forest.plantIds.includes(existing.id)) {
        status.textContent = `${existing.name} is already in ${forest.name}.`;
        return;
      }
      forest.plantIds.push(existing.id);
    } else {
      const plant = {
        id: newId(),
        name,
        scientificName: scientificInput.value.trim(),
        family: familyInput.value.trim(),
        description: descriptionInput.value.trim(),
        imageUrl,
        imageChecked: Boolean(imageUrl),
      };
      data.plants.push(plant);
      forest.plantIds.push(plant.id);
    }
    save();
    render();
  });

  return form;
}

addForestForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.forest.value.trim();
  if (!name) return;
  const forest = {
    id: newId(),
    name,
    location: form.elements.location.value.trim(),
    description: form.elements.description.value.trim(),
    plantIds: [],
  };
  data.forests.push(forest);
  openForests.add(forest.id);
  form.reset();
  save();
  render();
});

searchInput.addEventListener('input', render);

async function init() {
  if (cloudEnabled) {
    setSyncStatus('Loading from the cloud...');
    try {
      await loadFromCloud();
    } catch (error) {
      console.error(error);
      setSyncStatus('Could not load from the cloud. Check your connection and reload the page.', true);
      return;
    }
    setSyncStatus('');
  } else {
    loadLocal();
  }
  addForestForm.hidden = false;
  searchBox.hidden = false;
  render();
}

init();
