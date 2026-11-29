// Settings for the plant identification model used on the "Identify the missing understory" page.
//
// `url` is the Teachable Machine model trained from "plant recognition/plant recognition.tm". It must end
// with a slash. To use a retrained model, export it from Teachable Machine (Export Model > Tensorflow.js >
// Upload my model) and paste the new shareable link here. If you add plants to the model, keep their
// class names as either the plant's scientific name (like "Blechnum indicum" or "Calamus spp.") or add
// the common name to `classScientific` below so the page can match them to the forest's plant list.
const MODEL_CONFIG = {
  url: 'https://teachablemachine.withgoogle.com/models/hx-lLqYdO/',

  // A plant counts as present when the model is at least this sure about a photo. The model picks one
  // best match per photo, so a photo can show at most one plant at this level.
  threshold: 0.7,

  // Scientific names for model classes that are named with a common name.
  classScientific: {
    'Bluebunch wheatgrass': 'Pseudoroegneria spicata',
    'Cereal wild rye': 'Secale cereale',
    'Bulbous bluegrass': 'Poa bulbosa',
    'Cheatgrass': 'Bromus tectorum',
    'Arrowleaf balsamroot': 'Balsamorhiza sagittata',
    'Columbia goldenweed': 'Pyrrocoma carthamoides',
    'Bulbous prairie-star': 'Lithophragma glabrum',
    "Cat's ears": 'Calochortus lyallii',
    'Bugloss fiddleneck': 'Amsinckia lycopsoides',
    'Big sagebrush': 'Artemisia tridentata',
    'Bitterbrush': 'Purshia tridentata',
    'Bearded hawksbeard': 'Crepis barbigera',
    'Load-arrow waterleaf': 'Hydrophyllum capitatum',
  },
};
