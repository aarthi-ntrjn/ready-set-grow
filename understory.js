(function () {
  // Set to the Teachable Machine shareable link (https://teachablemachine.withgoogle.com/models/<id>/) or to a folder holding an exported model.
  var MODEL_BASE_URL = 'https://teachablemachine.withgoogle.com/models/hx-lLqYdO/';
  var MODEL_URL = MODEL_BASE_URL + 'model.json';
  var METADATA_URL = MODEL_BASE_URL + 'metadata.json';
  var MAX_SIDE = 1600;
  var GRID = 3;
  var MIN_WHOLE_PROBABILITY = 0.7;
  var MIN_TILE_PROBABILITY = 0.6;
  var MIN_TILES = 2;

  var slots = {};
  ['before', 'after'].forEach(function (name) {
    slots[name] = {
      key: 'understory-' + name + '-image',
      input: document.getElementById(name + '-file'),
      figure: document.getElementById(name + '-figure'),
      preview: document.getElementById(name + '-preview'),
      caption: document.getElementById(name + '-caption'),
      error: document.getElementById(name + '-error'),
      remove: document.getElementById(name + '-remove'),
      hasImage: false
    };
  });

  var detectButton = document.getElementById('detect-button');
  var statusEl = document.getElementById('detect-status');
  var resultsSection = document.getElementById('results');
  var resultsList = document.getElementById('results-list');
  var modelPromise = null;

  function updateDetectButton() {
    detectButton.disabled = !(slots.before.hasImage && slots.after.hasImage);
  }

  function setStatus(message, isError) {
    statusEl.textContent = message;
    statusEl.className = isError ? 'error' : '';
  }

  function showSlotError(slot, message) {
    slot.error.textContent = message;
    slot.error.hidden = !message;
  }

  function showImage(slot, dataUrl, name) {
    slot.preview.src = dataUrl;
    slot.caption.textContent = name || '';
    slot.figure.hidden = false;
    slot.hasImage = true;
    updateDetectButton();
  }

  function clearImage(slot) {
    try { localStorage.removeItem(slot.key); } catch (e) {}
    slot.input.value = '';
    slot.figure.hidden = true;
    slot.preview.removeAttribute('src');
    slot.hasImage = false;
    showSlotError(slot, '');
    resultsSection.hidden = true;
    updateDetectButton();
  }

  function downscale(slot, file, done) {
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      done(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      showSlotError(slot, 'That file could not be read as an image.');
    };
    img.src = url;
  }

  Object.keys(slots).forEach(function (name) {
    var slot = slots[name];

    slot.input.addEventListener('change', function () {
      var file = slot.input.files[0];
      showSlotError(slot, '');
      if (!file) return;
      if (file.type.indexOf('image/') !== 0) {
        showSlotError(slot, 'Please choose an image file.');
        return;
      }
      downscale(slot, file, function (dataUrl) {
        showImage(slot, dataUrl, file.name);
        resultsSection.hidden = true;
        try {
          localStorage.setItem(slot.key, JSON.stringify({ name: file.name, data: dataUrl }));
        } catch (e) {
          showSlotError(slot, 'The image is shown but could not be saved in this browser.');
        }
      });
    });

    slot.remove.addEventListener('click', function () { clearImage(slot); });

    try {
      var saved = JSON.parse(localStorage.getItem(slot.key));
      if (saved && saved.data) showImage(slot, saved.data, saved.name);
    } catch (e) {}
  });

  function loadModel() {
    if (!modelPromise) {
      if (!window.tmImage) {
        return Promise.reject(new Error('The Teachable Machine library could not be loaded. Check your internet connection.'));
      }
      modelPromise = window.tmImage.load(MODEL_URL, METADATA_URL).catch(function (e) {
        modelPromise = null;
        throw new Error('The plant recognition model could not be loaded from "' + MODEL_BASE_URL + '". Set MODEL_BASE_URL in understory.js to the Teachable Machine shareable link.');
      });
    }
    return modelPromise;
  }

  function waitForImage(img) {
    return img.complete && img.naturalWidth ? Promise.resolve() : new Promise(function (resolve, reject) {
      img.onload = resolve;
      img.onerror = reject;
    });
  }

  // Classifies the whole photo and a grid of tiles so that several plants in one photo can be found.
  // A plant counts as present when it is the clear answer for the whole photo, or for at least MIN_TILES tiles.
  function detectPlants(model, img) {
    var crops = [{ x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight, whole: true }];
    var tileW = Math.floor(img.naturalWidth / GRID);
    var tileH = Math.floor(img.naturalHeight / GRID);
    for (var row = 0; row < GRID; row++) {
      for (var col = 0; col < GRID; col++) {
        crops.push({ x: col * tileW, y: row * tileH, w: tileW, h: tileH });
      }
    }
    var found = {};
    var tileVotes = {};
    var chain = Promise.resolve();
    crops.forEach(function (crop) {
      chain = chain.then(function () {
        var canvas = document.createElement('canvas');
        canvas.width = 224;
        canvas.height = 224;
        canvas.getContext('2d').drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, 224, 224);
        return model.predict(canvas).then(function (predictions) {
          var best = predictions.reduce(function (a, b) { return b.probability > a.probability ? b : a; });
          if (crop.whole) {
            if (best.probability >= MIN_WHOLE_PROBABILITY) found[best.className] = true;
          } else if (best.probability >= MIN_TILE_PROBABILITY) {
            tileVotes[best.className] = (tileVotes[best.className] || 0) + 1;
          }
        });
      });
    });
    return chain.then(function () {
      Object.keys(tileVotes).forEach(function (name) {
        if (tileVotes[name] >= MIN_TILES) found[name] = true;
      });
      return Object.keys(found);
    });
  }

  function normalize(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  }

  function findDetails(className) {
    var target = normalize(className);
    var plants = window.PLANT_DETAILS || [];
    var i;
    for (i = 0; i < plants.length; i++) {
      var scientific = normalize(plants[i].scientific.replace(/ spp\.$/, ''));
      if (target === scientific || target.indexOf(scientific) !== -1) return plants[i];
    }
    for (i = 0; i < plants.length; i++) {
      var names = plants[i].common.split('/').concat(plants[i].common);
      if (names.some(function (n) { return normalize(n) === target; })) return plants[i];
    }
    return null;
  }

  function addDetail(list, label, value) {
    var dt = document.createElement('dt');
    dt.textContent = label;
    var dd = document.createElement('dd');
    dd.textContent = value;
    list.appendChild(dt);
    list.appendChild(dd);
  }

  function renderMissing(classNames) {
    resultsList.textContent = '';
    if (!classNames.length) {
      var none = document.createElement('p');
      none.textContent = 'No missing plants were detected. Every plant found in the before image is also in the after image.';
      resultsList.appendChild(none);
    }
    classNames.forEach(function (className) {
      var plant = findDetails(className);
      var card = document.createElement('article');
      card.className = 'result-card';
      var title = document.createElement('h3');
      title.textContent = plant ? plant.common : className;
      card.appendChild(title);
      var list = document.createElement('dl');
      addDetail(list, 'Common name', plant ? plant.common : className);
      addDetail(list, 'Scientific name', plant ? plant.scientific : 'Not in the plant details list');
      addDetail(list, 'Details', plant && plant.description ? plant.description : 'No further details are on file for this plant yet.');
      if (plant) {
        addDetail(list, 'Forest', plant.forest);
        addDetail(list, 'Type', plant.category);
      }
      card.appendChild(list);
      resultsList.appendChild(card);
    });
    resultsSection.hidden = false;
  }

  detectButton.addEventListener('click', function () {
    detectButton.disabled = true;
    resultsSection.hidden = true;
    setStatus('Loading the plant recognition model...', false);
    loadModel().then(function (model) {
      setStatus('Looking for plants in both images...', false);
      return Promise.all([waitForImage(slots.before.preview), waitForImage(slots.after.preview)]).then(function () {
        return detectPlants(model, slots.before.preview);
      }).then(function (beforePlants) {
        return detectPlants(model, slots.after.preview).then(function (afterPlants) {
          return beforePlants.filter(function (name) { return afterPlants.indexOf(name) === -1; });
        });
      });
    }).then(function (missing) {
      renderMissing(missing);
      setStatus('Done.', false);
    }).catch(function (e) {
      setStatus(e.message || 'Something went wrong while detecting plants.', true);
    }).then(updateDetectButton);
  });

  updateDetectButton();
})();
