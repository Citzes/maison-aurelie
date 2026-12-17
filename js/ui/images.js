import { siteImages } from "../data/site-images.js";

export function loadImage(imageElement, sourceUrl) {
  const frame = imageElement.closest(".media-frame");
  imageElement.addEventListener("load", () => imageElement.classList.add("is-loaded"), { once: true });
  imageElement.addEventListener("error", () => {
    imageElement.remove();
    frame?.classList.add("is-fallback");
  }, { once: true });
  imageElement.src = sourceUrl;
}

export function loadSiteImages(root = document) {
  root.querySelectorAll("img[data-image]").forEach((imageElement) => {
    const sourceUrl = siteImages[imageElement.dataset.image];
    if (sourceUrl) loadImage(imageElement, sourceUrl);
  });
}
