// Makes small web copies of the photos in photos-original/. Run: node photos.mjs
import sharp from "sharp";
const photos = { exterior: "exterior 1", beach: "sea landscape 3", balcony: "mainbalcony", "event-hall": "hall 1", "living-hall": "hall down", "suite-ground": "suite bedroom",
  "suite-upstairs": "suite 2 a", "bedroom-1": "bedroom 1", "bedroom-2": "bedroom 3", kitchen: "kitchen", "sit-out": "sitout 2", bathroom: "bathroom 4" };
for (const [name, file] of Object.entries(photos)) {
  for (const width of [640, 1600]) {
    await sharp(`photos-original/${file}.jpg`).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`public/photos/${name}-${width}.webp`);
  }
}
