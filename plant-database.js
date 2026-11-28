const STORAGE_KEY = 'ready-set-grow-forests';

const forests = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

const forestsEl = document.getElementById('forests');
const emptyMessageEl = document.getElementById('empty-message');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forests));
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
function nameRow(container, name, kind, onRename, onDelete) {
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
    cancelBtn.addEventListener('click', () => nameRow(container, name, kind, onRename, onDelete));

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
        item.className = 'row';
        nameRow(
          item,
          plant,
          'plant',
          (newName) => {
            forest.plants[plantIndex] = newName;
            save();
            render();
          },
          () => {
            forest.plants.splice(plantIndex, 1);
            save();
            render();
          }
        );
        list.append(item);
      });
      section.append(list);
    }

    const form = document.createElement('form');
    form.className = 'inline-form';

    const inputId = `plant-name-${index}`;
    const label = document.createElement('label');
    label.htmlFor = inputId;
    label.textContent = `Add a plant to ${forest.name}`;

    const input = document.createElement('input');
    input.id = inputId;
    input.type = 'text';
    input.required = true;

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.textContent = 'Add plant';

    form.append(label, input, addBtn);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) return;
      forest.plants.push(name);
      save();
      render();
    });
    section.append(form);

    forestsEl.append(section);
  });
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
