
// PIXELAI - FRONTEND IMAGE SEARCH

const images = [
  {
    title: "Mountain Paradise",
    category: "nature",
    tags: "mountain landscape sky clouds",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
  },
  {
    title: "Ocean Dreams",
    category: "nature",
    tags: "ocean sea water beach blue",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
  },
  {
    title: "Luxury Sports Car",
    category: "cars",
    tags: "sports car luxury vehicle automobile",
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
  },
  {
    title: "Modern Architecture",
    category: "architecture",
    tags: "building architecture modern city",
    url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
  },
  {
    title: "Wild Fox",
    category: "animals",
    tags: "fox animal wildlife nature",
    url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
  },
  {
    title: "Forest Adventure",
    category: "nature",
    tags: "forest trees green nature woods",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
  },
  {
    title: "City Lights",
    category: "architecture",
    tags: "city buildings night architecture",
    url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900"
  },
  {
    title: "Powerful Supercar",
    category: "cars",
    tags: "car supercar vehicle sports luxury",
    url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900"
  },
  {
    title: "Cute Cat",
    category: "animals",
    tags: "cat kitten pet animal",
    url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900"
  },
  {
    title: "Digital Technology",
    category: "technology",
    tags: "technology computer digital artificial intelligence",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
  },
  {
    title: "Desert Journey",
    category: "nature",
    tags: "desert sand landscape nature",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"
  },
  {
    title: "Glass Building",
    category: "architecture",
    tags: "architecture glass skyscraper building",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
  },
  {
    title: "Majestic Lion",
    category: "animals",
    tags: "lion wildlife animal safari",
    url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=900"
  },
  {
    title: "Neon Technology",
    category: "technology",
    tags: "neon technology computer futuristic",
    url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900"
  },
  {
    title: "Mountain Lake",
    category: "nature",
    tags: "lake mountain water reflection landscape",
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
  },
  {
    title: "Classic Automobile",
    category: "cars",
    tags: "classic car automobile vintage",
    url: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900"
  }
];

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const downloadButton = document.getElementById("downloadButton");

let activeCategory = "all";
let currentImage = null;
let toastTimer;

// Show images in the gallery
function displayImages(list) {
  gallery.innerHTML = "";

  resultCount.textContent =
    `${list.length} image${list.length === 1 ? "" : "s"} found`;

  emptyState.hidden = list.length !== 0;

  list.forEach((image, index) => {
    const card = document.createElement("article");
    card.className = "image-card";
    card.style.animationDelay = `${Math.min(index * 45, 400)}ms`;

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.title;
    img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "image-overlay";

    const details = document.createElement("div");

    const title = document.createElement("div");
    title.className = "image-title";
    title.textContent = image.title;

    const category = document.createElement("div");
    category.className = "image-category";
    category.textContent = image.category;

    details.append(title, category);

    const quickView = document.createElement("button");
    quickView.className = "quick-view";
    quickView.type = "button";
    quickView.textContent = "↗";
    quickView.setAttribute("aria-label", `Preview ${image.title}`);

    overlay.append(details, quickView);
    card.append(img, overlay);

    card.addEventListener("click", () => openModal(image));
    gallery.appendChild(card);
  });
}

// Search images by title, category and tags
function searchImages() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = images.filter(image => {
    const matchesCategory =
      activeCategory === "all" ||
      image.category === activeCategory;

    const searchableText =
      `${image.title} ${image.category} ${image.tags}`.toLowerCase();

    const matchesSearch =
      query === "" || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  displayImages(filtered);
}

// Category buttons
document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;
    searchImages();
  });
});

// Search button and live typing
searchButton.addEventListener("click", searchImages);

searchInput.addEventListener("input", searchImages);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") searchImages();
});

// Suggested search words
document.querySelectorAll(".hint").forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;

    activeCategory = "all";
    document.querySelectorAll(".category").forEach(item => {
      item.classList.toggle("active", item.dataset.category === "all");
    });

    searchImages();
    document.getElementById("explore").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Open image preview
function openModal(image) {
  currentImage = image;

  modalImage.src = image.url;
  modalImage.alt = image.title;
  modalTitle.textContent = image.title;
  modalCategory.textContent = image.category;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Close image preview
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

// Download selected image
downloadButton.addEventListener("click", async () => {
  if (!currentImage) return;

  const originalText = downloadButton.textContent;
  downloadButton.textContent = "Downloading...";
  downloadButton.disabled = true;

  try {
    const response = await fetch(currentImage.url);

    if (!response.ok) {
      throw new Error("Image download failed");
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `${currentImage.title.replace(/[^a-z0-9]/gi, "-")}.jpg`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(blobUrl);
    showToast("Your image download has started!");
  } catch (error) {
    showToast("Download blocked. Opening image in a new tab.");
    window.open(currentImage.url, "_blank", "noopener");
  } finally {
    downloadButton.textContent = originalText;
    downloadButton.disabled = false;
  }
});

// Reset search
document.getElementById("resetButton").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "all";

  document.querySelectorAll(".category").forEach(item => {
    item.classList.toggle("active", item.dataset.category === "all");
  });

  searchImages();
});

// Small notification
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Start website
displayImages(images);
