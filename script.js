<!-- AI Helped with everything -->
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
    location: "Farrington Square, near D Lounge",
    lat: 40.609463,
    lng: -75.377302,
    description: "A leaf from the birch family, with its identification narrowed to birch or hophornbeam."
  },
  {
    number: 2,
    name: "Maple Tree",
    botanical: "Acer",
    location: "Near Christmas-Saucon Hall/Annex, along the surrounding campus grounds",
    lat: 40.607874,
    lng: -75.376916,
    description: "A leaf from the maple genus, Acer, which includes a variety of deciduous trees."
  },
  {
    number: 3,
    name: "Red Maple",
    botanical: "Acer rubrum",
    location: "Near Zoellner Arts Center, by the outdoor sculpture/courtyard",
    lat: 40.607813,
    lng: -75.373536,
    description: "A red maple leaf, identified as Acer rubrum, a deciduous tree known for its seasonal foliage."
  },
  {
    number: 4,
    name: "Eastern Redbud",
    botanical: "Cercis canadensis",
    location: "Near Singleton dorm building, toward the back of the building",
    lat: 40.604500,
    lng: -75.379086,
    description: "Recognized by its characteristic heart-shaped leaf, the Eastern Redbud is a deciduous tree native to eastern North America."
  },
  {
    number: 5,
    name: "Asian Bittersweet",
    botanical: "Celastrus orbiculatus",
    location: "Near Development Annex House, along Brodhead Avenue",
    lat: 40.605665,
    lng: -75.381145,
    description: "An invasive woody vine or shrub with rounded leaves and a climbing growth habit."
  },
  {
    number: 6,
    name: "Japanese Zelkova / American Elm",
    botanical: "Zelkova / Ulmus",
    location: "Near Lehigh Risk Management, 616 Brodhead Avenue",
    lat: 40.606594,
    lng: -75.381038,
    description: "An elm-family leaf identified as either Japanese Zelkova or American Elm."
  },
  {
    number: 7,
    name: "Northern Red Oak / Pin Oak",
    botanical: "Quercus rubra / Quercus palustris",
    location: "Near Alumni Memorial Building, on the landscaped grounds by the steps",
    lat: 40.606899,
    lng: -75.380939,
    description: "A leaf from the red oak group, with identification narrowed to Northern Red Oak or Pin Oak."
  },
  {
    number: 8,
    name: "American Sweetgum",
    botanical: "Liquidambar styraciflua",
    location: "Wooded area between Brodhead Avenue and Memorial Drive West, near Alumni Memorial Building",
    lat: 40.607628,
    lng: -75.380373,
    description: "An American Sweetgum leaf displaying the yellow phase of its autumn foliage."
  },
  {
    number: 9,
    name: "Dawn Redwood",
    botanical: "Metasequoia glyptostroboides",
    location: "Near Packer Memorial Church",
    lat: 40.607946,
    lng: -75.377600,
    description: "A deciduous conifer sprig with opposite-arranged needles, characteristic of Dawn Redwood."
  },
  {
    number: 10,
    name: "Pin Oak / Scarlet Oak",
    botanical: "Quercus palustris / Quercus coccinea",
    location: "Near FML Library (Fairchild-Martindale Library), by the outdoor seating area",
    lat: 40.608662,
    lng: -75.378225,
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


// 
// LOCATIONS PAGE - INTERACTIVE LEAF MAP
// Map library: Leaflet
// Map tiles: OpenStreetMap
// 

const leafMapElement = document.getElementById("leaf-map");

if (leafMapElement && typeof L !== "undefined") {

  // Initialize map centered on Lehigh University
  const leafMap = L.map("leaf-map").setView(
    [40.6075, -75.3780],
    16
  );

  // OpenStreetMap map tiles
  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }
  ).addTo(leafMap);


  // Create a marker for every leaf in the collection
  leaves.forEach((leaf) => {

    const leafIcon = L.divIcon({
      className: "leaf-map-marker",

      html: `
        <img
          src="${githubImage(leaf.number)}"
          alt="${leaf.name}"
          title="${leaf.name}"
        >
      `,

      iconSize: [54, 54],
      iconAnchor: [27, 27],
      popupAnchor: [0, -25]
    });


    // Add leaf marker using its saved coordinates
    L.marker(
      [leaf.lat, leaf.lng],
      { icon: leafIcon }
    )
      .addTo(leafMap)

      // Display specimen information when marker is clicked
      .bindPopup(`
        <div class="leaf-popup">

          <h3>${leaf.name}</h3>

          <p><em>${leaf.botanical}</em></p>

          <p>${leaf.location}</p>

          <a href="specimen.html?leaf=${leaf.number}">
            View Specimen
          </a>

        </div>
      `);

  });

}
