<script>
  window.addEventListener('DOMContentLoaded', () => {
    const localImages = [
      'image.png',
      'image (1).png',
      'image (2).png',
      'image (3).png'
    ].map(path => encodeURI(path));

    const hero = document.querySelector('.hero-image');
    if (hero) {
      hero.style.backgroundImage = `url('${localImages[0]}')`;
      hero.setAttribute('aria-label', 'Otentic Mega Apartment property interior');
    }

    const split = document.querySelector('.split-image');
    if (split) {
      split.style.backgroundImage = `url('${localImages[1]}')`;
      split.setAttribute('role', 'img');
      split.setAttribute('aria-label', 'Otentic Mega Apartment living area');
    }

    document.querySelectorAll('.room-image').forEach((element, index) => {
      element.style.backgroundImage = `url('${localImages[(index % 3) + 1]}')`;
    });

    document.querySelectorAll('.gallery-item').forEach((element, index) => {
      const image = localImages[index % localImages.length];
      element.dataset.image = image;
      element.style.backgroundImage = `url('${image}')`;
    });

    const dialogImage = document.getElementById('dialogImage');
    document.querySelectorAll('.gallery-item').forEach(element => {
      element.addEventListener('click', () => {
        if (dialogImage) dialogImage.src = element.dataset.image;
      });
    });
  });
</script>
