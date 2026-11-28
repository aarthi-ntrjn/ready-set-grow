const STORAGE_KEY = 'ready-set-grow-forests';

// Plants were originally stored as plain name strings.
const forests = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').map((forest) => ({
  ...forest,
  plants: forest.plants.map((plant) =>
    typeof plant === 'string' ? { name: plant, scientificName: '', family: '', description: '' } : plant
  ),
}));

const forestsEl = document.getElementById('forests');
const emptyMessageEl = document.getElementById('empty-message');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forests));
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
// `extra`, if given, creates an element shown right after the name.
function nameRow(container, name, kind, onRename, onDelete, extra) {
  container.replaceChildren();

  const nameEl = document.createElement('span');
  nameEl.className = 'name';
  nameEl.textContent = name;

  const editBtn = button('Edit', 'secondary', `Edit ${kind} ${name}`);
  const deleteBtn = button('Delete', 'danger', `Delete ${kind} ${name}`);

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
    cancelBtn.addEventListener('click', () => nameRow(container, name, kind, onRename, onDelete, extra));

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

  container.append(nameEl);
  if (extra) container.append(extra());
  container.append(editBtn, deleteBtn);
}

// "Hover to see image" hint; the image is looked up on first hover for plants saved without one.
function imageHint(plant) {
  const hint = document.createElement('span');
  hint.className = 'image-hint';
  hint.tabIndex = 0;
  hint.textContent = 'Hover to see image';

  const popup = document.createElement('span');
  popup.className = 'image-popup';
  hint.append(popup);

  function showImage() {
    popup.replaceChildren();
    if (plant.imageUrl) {
      const img = document.createElement('img');
      img.src = plant.imageUrl;
      img.alt = plant.name;
      popup.append(img);
    } else {
      popup.textContent = 'No image available';
    }
  }

  async function load() {
    if (plant.imageUrl || plant.imageChecked) {
      showImage();
      return;
    }
    popup.textContent = 'Loading image...';
    let details = null;
    try {
      details = await lookupPlant(plant.name);
    } catch {
      showImage();
      return;
    }
    plant.imageUrl = (details && details.imageUrl) || '';
    plant.imageChecked = true;
    save();
    showImage();
  }

  hint.addEventListener('mouseenter', load);
  hint.addEventListener('focus', load);
  return hint;
}

function render() {
  forestsEl.replaceChildren();
  emptyMessageEl.hidden = forests.length > 0;

  forests.forEach((forest, index) => {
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
        const message = forest.plants.length
          ? `Delete ${forest.name} and its ${forest.plants.length} plant(s)?`
          : `Delete ${forest.name}?`;
        if (!confirm(message)) return;
        forests.splice(index, 1);
        save();
        render();
      }
    );
    section.append(heading);

    if (forest.plants.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No plants yet.';
      section.append(empty);
    } else {
      const list = document.createElement('ul');
      list.className = 'plants';
      forest.plants.forEach((plant, plantIndex) => {
        const item = document.createElement('li');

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
            forest.plants.splice(plantIndex, 1);
            save();
            render();
          },
          () => imageHint(plant)
        );
        item.append(row);

        const details = [plant.scientificName, plant.family && `Family: ${plant.family}`].filter(Boolean);
        if (details.length) {
          const meta = document.createElement('p');
          meta.className = 'details';
          meta.textContent = details.join(' \u00b7 ');
          item.append(meta);
        }
        if (plant.description) {
          const description = document.createElement('p');
          description.className = 'details';
          description.textContent = plant.description;
          item.append(description);
        }

        list.append(item);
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
    status.textContent = 'Looking up details...';
    timer = setTimeout(async () => {
      let details = null;
      try {
        details = await lookupPlant(name);
      } catch {
        // Treated the same as no result.
      }
      if (id !== lookupId) return;
      applyDetails(details);
      status.textContent = details
        ? 'Details filled in. You can edit them before adding.'
        : 'No details found. You can fill them in yourself.';
    }, 600);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    forest.plants.push({
      name,
      scientificName: scientificInput.value.trim(),
      family: familyInput.value.trim(),
      description: descriptionInput.value.trim(),
      imageUrl,
      imageChecked: Boolean(imageUrl),
    });
    save();
    render();
  });

  return form;
}

document.getElementById('add-forest').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.getElementById('forest-name');
  const name = input.value.trim();
  if (!name) return;
  forests.push({ name, plants: [] });
  input.value = '';
  save();
  render();
});

render();
