import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default async function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows.find((row) => row.querySelector('picture'));
  const textRows = rows.filter((row) => !row.querySelector('picture'));

  const inner = document.createElement('div');
  inner.className = 'hero-banner-inner';

  if (imageRow) {
    const picture = imageRow.querySelector('picture');
    const img = picture.querySelector('img');
    const imageDiv = document.createElement('div');
    imageDiv.className = 'hero-banner-image';
    const optimizedPic = createOptimizedPicture(img.src, img.alt, true, [
      { media: '(min-width: 900px)', width: '1200' },
      { width: '750' },
    ]);
    moveInstrumentation(picture, optimizedPic);
    imageDiv.append(optimizedPic);
    inner.append(imageDiv);
  }

  const contentDiv = document.createElement('div');
  contentDiv.className = 'hero-banner-content';

  textRows.forEach((row, i) => {
    const cell = row.firstElementChild;
    if (!cell) return;
    if (i === 0) {
      let heading = cell.querySelector('h1, h2, h3');
      if (!heading) {
        heading = document.createElement('h1');
        heading.textContent = cell.textContent.trim();
      }
      moveInstrumentation(cell, heading);
      contentDiv.append(heading);
    } else {
      const descDiv = document.createElement('div');
      descDiv.className = 'hero-banner-description';
      moveInstrumentation(cell, descDiv);
      while (cell.firstChild) descDiv.append(cell.firstChild);
      contentDiv.append(descDiv);
    }
  });

  inner.append(contentDiv);
  block.replaceChildren(inner);
}
