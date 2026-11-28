const LEGACY_KEY = 'ready-set-grow-forests';
const DATA_KEY = 'ready-set-grow-data';
const SEEDED_KEY = 'ready-set-grow-seeded';

// Plants are shared: each plant exists once in `plants`, and forests link to it by id.
const data = { forests: [], plants: [] };

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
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

const storedData = localStorage.getItem(DATA_KEY);
if (storedData) {
  Object.assign(data, JSON.parse(storedData));
} else {
  importLegacyForests(JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]'));
  save();
}

const forestsEl = document.getElementById('forests');
const emptyMessageEl = document.getElementById('empty-message');

function save() {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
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

// A plant that no forest uses any more is removed from the database.
function removeUnusedPlants() {
  data.plants = data.plants.filter((plant) => data.forests.some((forest) => forest.plantIds.includes(plant.id)));
}

async function fetchJson(url) {
  const response = await fetch(url);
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
function nameRow(container, name, kind, onRename, onDelete, deleteText = 'Delete') {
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
    cancelBtn.addEventListener('click', () => nameRow(container, name, kind, onRename, onDelete, deleteText));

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

  container.append(nameEl, editBtn, deleteBtn);
}

// Shows the plant's image; plants saved without one get a lookup the first time they're displayed.
function plantImage(plant) {
  const wrapper = document.createElement('div');
  wrapper.className = 'plant-image';

  function show() {
    wrapper.replaceChildren();
    if (plant.imageUrl) {
      const img = document.createElement('img');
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

// Reads an image file and scales it down so it fits comfortably in local storage.
async function fileToDataUrl(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 480 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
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
      imageUrl = await fileToDataUrl(file);
      urlInput.value = '';
      showPreview();
    } catch {
      imageStatus.textContent = 'That file could not be read as an image.';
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

function render() {
  forestsEl.replaceChildren();
  emptyMessageEl.hidden = data.forests.length > 0;

  data.forests.forEach((forest, index) => {
    const section = document.createElement('section');
    section.className = 'forest';

    const heading = document.createElement('h2');
    heading.className = 'row';
    nameRow(
      heading,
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
        removeUnusedPlants();
        save();
        render();
      }
    );
    section.append(heading, forestInfo(forest, index));

    const plants = forest.plantIds.map(plantById).filter(Boolean);
    if (plants.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No plants yet.';
      section.append(empty);
    } else {
      const list = document.createElement('ul');
      list.className = 'plants';
      plants.forEach((plant, plantIndex) => {
        list.append(plantItem(forest, plant, index, plantIndex));
      });
      section.append(list);
    }

    section.append(plantForm(forest, index));

    forestsEl.append(section);
  });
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

document.getElementById('add-forest').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.forest.value.trim();
  if (!name) return;
  data.forests.push({
    id: newId(),
    name,
    location: form.elements.location.value.trim(),
    description: form.elements.description.value.trim(),
    plantIds: [],
  });
  form.reset();
  save();
  render();
});

render();
