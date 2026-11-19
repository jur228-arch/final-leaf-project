
// IMAGE SOURCE
const githubImage = (number) => {
  const fileNumber = String(number).padStart(2, "0");

  return `https://raw.githubusercontent.com/jur228-arch/lehigh-leaf-collection/main/Leaf-${fileNumber}.png`;
};


// ==========================================
// SPECIMEN COLLECTION DATABASE
// ==========================================

const leaves = [
  {
    number: 1,
    name: "Birch / Hophornbeam",
    botanical: "Betula / Ostrya",
    location: "Near Farrington Square, by the dorm building",
    description: "A leaf from the birch family, with its identification narrowed to birch or hophornbeam."
  },
  {
    number: 2,
    name: "Maple Tree",
    botanical: "Acer",
    location: "Location not recorded",
    description: "A leaf from the maple genus, Acer, which includes a variety of deciduous trees."
  },
  {
    number: 3,
    name: "Red Maple",
    botanical: "Acer rubrum",
    location: "Location not recorded",
    description: "A red maple leaf, identified as Acer rubrum, a deciduous tree known for its seasonal foliage."
  },
  {
    number: 4,
    name: "Eastern Redbud",
    botanical: "Cercis canadensis",
    location: "Location not recorded",
    description: "Recognized by its characteristic heart-shaped leaf, the Eastern Redbud is a deciduous tree native to eastern North America."
  },
  {
    number: 5,
    name: "Asian Bittersweet",
    botanical: "Celastrus orbiculatus",
    location: "Location not recorded",
    description: "An invasive woody vine or shrub with rounded leaves and a climbing growth habit."
  },
  {
    number: 6,
    name: "Japanese Zelkova / American Elm",
    botanical: "Zelkova / Ulmus",
    location: "Location not recorded",
    description: "An elm-family leaf identified as either Japanese Zelkova or American Elm."
  },
  {
    number: 7,
    name: "Northern Red Oak / Pin Oak",
    botanical: "Quercus rubra / Quercus palustris",
    location: "Location not recorded",
    description: "A leaf from the red oak group, with identification narrowed to Northern Red Oak or Pin Oak."
  },
  {
    number: 8,
    name: "American Sweetgum",
    botanical: "Liquidambar styraciflua",
    location: "Location not recorded",
    description: "An American Sweetgum leaf displaying the yellow phase of its autumn foliage."
  },
  {
    number: 9,
    name: "Dawn Redwood",
    botanical: "Metasequoia glyptostroboides",
    location: "Location not recorded",
    description: "A deciduous conifer sprig with opposite-arranged needles, characteristic of Dawn Redwood."
  },
  {
    number: 10,
    name: "Pin Oak / Scarlet Oak",
    botanical: "Quercus palustris / Quercus coccinea",
    location: "Location not recorded",
    description: "A deeply lobed leaf from the red oak group, identified as Pin Oak or Scarlet Oak."
  }
];


// ==========================================
// HOMEPAGE SLIDESHOW
// ==========================================

const heroImage = document.getElementById("hero-leaf");
const heroNumber = document.getElementById("hero-number");
const heroName = document.getElementById("hero-name");

if (heroImage && heroNumber && heroName) {
  let currentSlide = 0;

  function showSlide() {
    const leaf = leaves[currentSlide];

    heroImage.src = githubImage(leaf.number);
    heroImage.alt = leaf.name;
    heroNumber.textContent = leaf.name;
    heroName.textContent = leaf.botanical;

    currentSlide = (currentSlide + 1) % leaves.length;
  }

  showSlide();
  setInterval(showSlide, 3500);
}


// ==========================================
// COLLECTION GALLERY AND SEARCH
// ==========================================

const collectionGrid = document.getElementById("collection-grid");
const searchInput = document.getElementById("leaf-search");
const emptyMessage = document.getElementById("empty-message");

if (collectionGrid) {

  function displayLeaves(collection) {
    collectionGrid.innerHTML = "";

    if (emptyMessage) {
      emptyMessage.style.display =
        collection.length === 0 ? "block" : "none";
    }

    collection.forEach((leaf) => {
      const card = document.createElement("a");

      card.className = "leaf-card";
      card.href = `specimen.html?leaf=${leaf.number}`;

      card.innerHTML = `
        <img
          class="leaf-card-image"
          src="${githubImage(leaf.number)}"
          alt="${leaf.name}"
        >

        <div class="leaf-card-info">
          <h3>${leaf.name}</h3>
        </div>
      `;

      collectionGrid.appendChild(card);
    });
  }

  displayLeaves(leaves);

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value.toLowerCase().trim();

      const filteredLeaves = leaves.filter((leaf) => {
        return (
          leaf.name.toLowerCase().includes(searchTerm) ||
          leaf.botanical.toLowerCase().includes(searchTerm)
        );
      });

      displayLeaves(filteredLeaves);
    });
  }
}


// ==========================================
// INDIVIDUAL SPECIMEN DETAILS
// ==========================================

const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailBotanical = document.getElementById("detail-botanical");
const detailLocation = document.getElementById("detail-location");
const detailDescription = document.getElementById("detail-description-text");

if (
  detailImage &&
  detailTitle &&
  detailBotanical &&
  detailLocation &&
  detailDescription
) {
  const parameters = new URLSearchParams(window.location.search);
  const selectedNumber = Number(parameters.get("leaf"));

  const selectedLeaf = leaves.find(
    (leaf) => leaf.number === selectedNumber
  );

  if (selectedLeaf) {
    const previousButton = document.getElementById("previous-leaf");
const nextButton = document.getElementById("next-leaf");

if (previousButton) {
  if (selectedLeaf.number > 1) {
    previousButton.href = `specimen.html?leaf=${selectedLeaf.number - 1}`;
  } else {
    previousButton.classList.add("disabled");
    previousButton.removeAttribute("href");
  }
}

if (nextButton) {
  if (selectedLeaf.number < leaves.length) {
    nextButton.href = `specimen.html?leaf=${selectedLeaf.number + 1}`;
  } else {
    nextButton.classList.add("disabled");
    nextButton.removeAttribute("href");
  }
}
    detailImage.src = githubImage(selectedLeaf.number);
    detailImage.alt = selectedLeaf.name;

    detailTitle.textContent = selectedLeaf.name;
    detailBotanical.textContent = selectedLeaf.botanical;
    detailLocation.textContent = selectedLeaf.location;
    detailDescription.textContent = selectedLeaf.description;

  } else {
    detailTitle.textContent = "Specimen Not Found";
    detailBotanical.textContent = "";
    detailLocation.textContent = "No location available";
    detailDescription.textContent =
      "Please return to the collection and select a specimen.";

    detailImage.removeAttribute("src");
  }
}
