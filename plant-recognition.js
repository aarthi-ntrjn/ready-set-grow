"use strict";

const modelUrl = "https://teachablemachine.withgoogle.com/models/e1EHlzRrw/";
const modelStatus = document.querySelector("#model-status");
const predictionStatus = document.querySelector("#prediction-status");
const imageInput = document.querySelector("#plant-images");
const preview = document.querySelector("#image-preview");
const recognizeButton = document.querySelector("#recognize-button");
const results = document.querySelector("#recognition-results");
const imageResults = document.querySelector("#image-results");
const form = document.querySelector("#plant-image-form");

let model;
let selectedImages = [];
let isAnalyzing = false;

function updateButton() {
  recognizeButton.disabled = !model || selectedImages.length === 0 || isAnalyzing;
}

function setStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function clearSelectedImages() {
  for (const selectedImage of selectedImages) {
    URL.revokeObjectURL(selectedImage.url);
  }
  selectedImages = [];
}

function createPreview(selectedImage) {
  const card = document.createElement("figure");
  card.className = "image-preview-card";

  const image = document.createElement("img");
  image.src = selectedImage.url;
  image.alt = `Selected photo: ${selectedImage.file.name}`;

  const caption = document.createElement("figcaption");
  caption.textContent = selectedImage.file.name;

  card.append(image, caption);
  return card;
}

function createPredictionCard(selectedImage) {
  const card = document.createElement("article");
  card.className = "prediction-card";

  const heading = document.createElement("h3");
  heading.textContent = selectedImage.file.name;

  const predictionList = document.createElement("ol");
  predictionList.className = "prediction-list";
  card.append(heading, predictionList);

  return { card, predictionList };
}

function addPrediction(predictionList, prediction, index) {
  const item = document.createElement("li");
  item.className = "prediction-item";

  const label = document.createElement("span");
  label.className = "prediction-label";
  label.textContent = prediction.className;

  const score = document.createElement("span");
  score.className = "prediction-score";
  score.textContent = `${(prediction.probability * 100).toFixed(1)}%`;

  const meter = document.createElement("span");
  meter.className = "prediction-meter";
  meter.setAttribute("role", "meter");
  meter.setAttribute("aria-label", `${prediction.className} match score`);
  meter.setAttribute("aria-valuemin", "0");
  meter.setAttribute("aria-valuemax", "100");
  meter.setAttribute("aria-valuenow", String((prediction.probability * 100).toFixed(1)));

  const bar = document.createElement("span");
  bar.className = "prediction-bar";
  bar.style.width = `${Math.max(0, Math.min(100, prediction.probability * 100))}%`;
  meter.append(bar);
  item.append(label, score, meter);

  if (index === 0) item.classList.add("top-prediction");
  predictionList.append(item);
}

async function loadModel() {
  try {
    model = await tmImage.load(`${modelUrl}model.json`, `${modelUrl}metadata.json`);
    setStatus(modelStatus, `Model ready: ${model.getTotalClasses()} plant classes.`);
    updateButton();
  } catch (error) {
    console.error("Could not load the plant recognition model.", error);
    setStatus(modelStatus, "The model could not be loaded. Check your connection and reload the page.", true);
  }
}

imageInput.addEventListener("change", async () => {
  results.hidden = true;
  imageResults.replaceChildren();
  preview.replaceChildren();
  clearSelectedImages();
  setStatus(predictionStatus, "");
  updateButton();

  const files = Array.from(imageInput.files ?? []);
  const invalidFiles = files.filter((file) => !file.type.startsWith("image/"));
  const imageFiles = files.filter((file) => file.type.startsWith("image/"));

  for (const file of imageFiles) {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;

    try {
      await image.decode();
      const selectedImage = { file, url, image };
      selectedImages.push(selectedImage);
      preview.append(createPreview(selectedImage));
    } catch (error) {
      URL.revokeObjectURL(url);
      console.error(`Could not read selected image "${file.name}".`, error);
      invalidFiles.push(file);
    }
  }

  preview.hidden = selectedImages.length === 0;
  if (selectedImages.length > 0) {
    const invalidMessage = invalidFiles.length > 0
      ? ` ${invalidFiles.length} file${invalidFiles.length === 1 ? " was" : "s were"} skipped because ${invalidFiles.length === 1 ? "it is" : "they are"} not a readable image.`
      : "";
    setStatus(
      predictionStatus,
      `${selectedImages.length} photo${selectedImages.length === 1 ? "" : "s"} ready.${invalidMessage}`,
      invalidFiles.length > 0,
    );
  } else if (files.length > 0) {
    setStatus(predictionStatus, "No readable image files were selected. Choose image files and try again.", true);
  }

  updateButton();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!model || selectedImages.length === 0 || isAnalyzing) return;

  isAnalyzing = true;
  updateButton();
  imageInput.disabled = true;
  setStatus(predictionStatus, `Analyzing ${selectedImages.length} photo${selectedImages.length === 1 ? "" : "s"}\u2026`);
  results.hidden = false;
  imageResults.replaceChildren();

  try {
    let failedPredictions = 0;

    for (const [index, selectedImage] of selectedImages.entries()) {
      setStatus(predictionStatus, `Analyzing photo ${index + 1} of ${selectedImages.length}\u2026`);
      const { card, predictionList } = createPredictionCard(selectedImage);
      imageResults.append(card);

      try {
        const predictions = await model.predict(selectedImage.image);
        predictions.sort((a, b) => b.probability - a.probability);

        for (const [predictionIndex, prediction] of predictions.slice(0, 5).entries()) {
          addPrediction(predictionList, prediction, predictionIndex);
        }

        if ((predictions[0]?.probability ?? 0) < 0.6) {
          const note = document.createElement("p");
          note.className = "recognition-status";
          note.textContent = "Low confidence. Try a clearer photo and compare with a plant reference.";
          card.append(note);
        }
      } catch (error) {
        failedPredictions += 1;
        console.error(`Plant photo prediction failed for "${selectedImage.file.name}".`, error);
        const message = document.createElement("p");
        message.className = "recognition-status error";
        message.textContent = "This photo could not be analyzed. Try another image.";
        card.append(message);
      }
    }

    const message = failedPredictions > 0
      ? `Finished with ${failedPredictions} photo${failedPredictions === 1 ? "" : "s"} that could not be analyzed.`
      : `Finished analyzing ${selectedImages.length} photo${selectedImages.length === 1 ? "" : "s"}.`;
    setStatus(predictionStatus, message, failedPredictions > 0);
  } finally {
    imageInput.disabled = false;
    isAnalyzing = false;
    updateButton();
  }
});

loadModel();
