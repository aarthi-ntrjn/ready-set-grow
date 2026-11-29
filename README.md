# ready-set-grow

## Identify a plant

Open `plant-recognition.html` to upload one or more plant photos and see the model's three closest matches for each image. The TensorFlow.js model is hosted by Teachable Machine, so an internet connection is required. Images are analyzed in the browser and are not uploaded.

Photos can be added in multiple selections and removed individually using the X on each preview. Adding or removing a photo clears the previous results; select Identify plants to analyze the current selection.

A loading indicator appears while the photos are being analyzed.

The model has 36 trained classes. Its suggestions are limited to those classes and should not be treated as definitive plant identifications.

For a prediction below 60% confidence, the page offers a link to Google Images for an optional search by image. This is only a confidence-based suggestion: the model cannot reliably detect whether a plant is outside its training classes, and a high-confidence result may still be wrong. The photo is not sent automatically; users must choose to upload it on Google Images.