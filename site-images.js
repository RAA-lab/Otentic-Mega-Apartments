/* Apply the repository's bundled property photos to the guest-facing website. */
(() => {
  const localImages = [
    'image.png',
    'image%20(1).png',
    'image%20(2).png',
    'image%20(3).png'
  ];

  const applyBackground = (element, image) => {
    if (!element) return;
    element.style.backgroundImage = `url("${image}")`;
    element.style.backgroundPosition = 'center';
    element.style.backgroundSize = 'cover';
  };

  document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero-image');
    applyBackground(hero, localImages[0]);
    hero?.setAttribute('aria-label', 'Otentic Mega Apartment property interior');

    const split = document.querySelector('.split-image');
    applyBackground(split, localImages[1]);
    split?.setAttribute('role', 'img');
    split?.setAttribute('aria-label', 'Otentic Mega Apartment living area');

    document.querySelectorAll('.room-image').forEach((element, index) => {
      applyBackground(element, localImages[(index % 3) + 1]);
    });

    document.querySelectorAll('.gallery-item').forEach((element, index) => {
      const image = localImages[index % localImages.length];
      element.dataset.image = image;
      applyBackground(element, image);
      element.setAttribute('aria-label', `View property photo ${index + 1}`);
      element.setAttribute('role', 'button');
      element.setAttribute('tabindex', '0');

      const openImage = () => {
        const dialogImage = document.getElementById('dialogImage');
        if (dialogImage) dialogImage.src = image;
      };
      element.addEventListener('click', openImage);
      element.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openImage();
        }
      });
    });
  });
})();
