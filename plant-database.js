const STORAGE_KEY = 'ready-set-grow-forests';

const forests = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

const forestsEl = document.getElementById('forests');
const emptyMessageEl = document.getElementById('empty-message');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forests));
}

function render() {
  forestsEl.replaceChildren();
  emptyMessageEl.hidden = forests.length > 0;

  forests.forEach((forest, index) => {
    const section = document.createElement('section');
    section.className = 'forest';

    const heading = document.createElement('h2');
    heading.textContent = forest.name;
    section.append(heading);

    if (forest.plants.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No plants yet.';
      section.append(empty);
    } else {
      const list = document.createElement('ul');
      list.className = 'plants';
      for (const plant of forest.plants) {
        const item = document.createElement('li');
        item.textContent = plant;
        list.append(item);
      }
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

    const button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Add plant';

    form.append(label, input, button);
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
