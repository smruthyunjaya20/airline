/**
 * Loads and decorates the hero block.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  // Promote the picture element to the block root so it renders as a full-bleed background
  const picture = block.querySelector('picture');
  if (picture) {
    const pictureContainer = picture.closest('div');
    block.prepend(picture);
    if (pictureContainer && pictureContainer !== block && !pictureContainer.children.length) {
      pictureContainer.remove();
    }
  }
}

