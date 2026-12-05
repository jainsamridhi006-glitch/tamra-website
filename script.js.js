document.addEventListener("DOMContentLoaded", function () {

  const hero = document.querySelector(".hero");
  const collectionImage = document.querySelector(
    '.card img[alt="Dhokra animal collection"]'
  );

  if (hero && collectionImage) {

    const heroImage = collectionImage.cloneNode(true);

    heroImage.className = "hero-photo";

    heroImage.alt = "TAMRA handcrafted Dhokra animal collection";

    hero.appendChild(heroImage);

  }

});