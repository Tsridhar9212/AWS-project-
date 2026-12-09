
// ========================================
// PIXELAI - FRONTEND IMAGE SEARCH
// ========================================

// DEMO IMAGE DATA
// Later, these image URLs will be replaced with AWS S3 URLs.

const images = [
    {
        title: "Mountain Sunrise",
        category: "nature",
        tags: ["mountain", "sunrise", "landscape", "nature"],
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },
    {
        title: "Forest Escape",
        category: "nature",
        tags: ["forest", "trees", "green", "nature"],
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },
    {
        title: "Ocean Waves",
        category: "nature",
        tags: ["ocean", "sea", "water", "beach"],
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
    },
    {
        title: "Beautiful Waterfall",
        category: "nature",
        tags: ["waterfall", "river", "nature", "water"],
        url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900"
    },
    {
        title: "Luxury Sports Car",
        category: "cars",
        tags: ["car", "sports", "luxury", "vehicle"],
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
    },
    {
        title: "Classic Car",
        category: "cars",
        tags: ["car", "classic", "vehicle", "automobile"],
        url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900"
    },
    {
        title: "Supercar Design",
        category: "cars",
        tags: ["supercar", "racing", "sports car"],
        url: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=900"
    },
    {
        title: "Urban Architecture",
        category: "architecture",
        tags: ["building", "city", "architecture", "urban"],
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "Modern Building",
        category: "architecture",
        tags: ["modern", "building", "design", "architecture"],
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
    },
    {
        title: "City Skyline",
        category: "architecture",
        tags: ["city", "skyline", "buildings", "urban"],
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "Wild Lion",
        category: "animals",
        tags: ["lion", "wildlife", "animal", "nature"],
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=900"
    },
    {
        title: "Beautiful Fox",
        category: "animals",
        tags: ["fox", "animal", "wildlife"],
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
    },
    {
        title: "Majestic Elephant",
        category: "animals",
        tags: ["elephant", "wildlife", "animal"],
        url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=900"
    },
    {
        title: "Artificial Intelligence",
        category: "technology",
        tags: ["ai", "technology", "artificial intelligence", "computer"],
        url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900"
    },
    {
        title: "Digital Technology",
        category: "technology",
        tags: ["digital", "technology", "data", "computer"],
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
    },
    {
        title: "Future Innovation",
        category: "technology",
        tags: ["innovation", "future", "technology", "circuit"],
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900"
    }
];


// ========================================
// DOM ELEMENTS
// ========================================

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const categoryButtons = document.querySelectorAll(".category");
const hintButtons = document.querySelectorAll(".hint");

const imageModal = document.getElementById("imageModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalButton = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const downloadButton = document.getElementById("downloadButton");

const resetButton = document.getElementById("resetButton");
const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");


// ========================================
// APPLICATION STATE
// ========================================

let activeCategory = "all";
let selectedImage = null;
let toastTimer;


// ========================================
// DISPLAY IMAGES
// ========================================

function displayImages(imageList) {

    gallery.innerHTML = "";

    resultCount.textContent =
        `${imageList.length} ${imageList.length === 1 ? "image" : "images"}`;

    if (imageList.length === 0) {
        emptyState.classList.add("show");
        return;
    }

    emptyState.classList.remove("show");

    imageList.forEach((image, index) => {

        const card = document.createElement("div");
        card.className = "image-card";
        card.style.animationDelay = `${index * 0.04}s`;

        const img = document.createElement("img");
        img.src = image.url;
        img.alt = image.title;
        img.loading = "lazy";

        img.addEventListener("error", () => {
            img.alt = "Image could not be loaded";
            img.style.minHeight = "180px";
            img.style.background = "#19192b";
        });

        const overlay = document.createElement("div");
        overlay.className = "image-overlay";

        const title = document.createElement("h3");
        title.className = "image-title";
        title.textContent = image.title;

        const category = document.createElement("p");
        category.className = "image-category";
        category.textContent = image.category;

        const quickView = document.createElement("button");
        quickView.className = "quick-view";
        quickView.type = "button";
        quickView.textContent = "↗";
        quickView.setAttribute("aria-label", "Preview image");

        overlay.appendChild(title);
        overlay.appendChild(category);

        card.appendChild(img);
        card.appendChild(overlay);
        card.appendChild(quickView);

        card.addEventListener("click", () => {
            openModal(image);
        });

        quickView.addEventListener("click", (event) => {
            event.stopPropagation();
            openModal(image);
        });

        gallery.appendChild(card);
    });
}


// ========================================
// SEARCH IMAGES
// ========================================

function searchImages() {

    const query = searchInput.value.trim().toLowerCase();

    const filteredImages = images.filter((image) => {

        const matchesCategory =
            activeCategory === "all" ||
            image.category === activeCategory;

        const searchableText = [
            image.title,
            image.category,
            ...image.tags
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });

    displayImages(filteredImages);
}


// Search button
searchButton.addEventListener("click", searchImages);


// Search while typing
searchInput.addEventListener("input", searchImages);


// Press Enter to search
searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchImages();
    }

});


// ========================================
// CATEGORY FILTER
// ========================================

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        categoryButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.category;

        searchImages();
    });

});


// ========================================
// SEARCH HINT BUTTONS
// ========================================

hintButtons.forEach((button) => {

    button.addEventListener("click", () => {

        searchInput.value = button.dataset.search;

        searchImages();

        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ========================================
// OPEN IMAGE PREVIEW
// ========================================

function openModal(image) {

    selectedImage = image;

    modalImage.src = image.url;
    modalImage.alt = image.title;

    modalTitle.textContent = image.title;
    modalCategory.textContent = image.category;

    imageModal.classList.add("open");

    document.body.style.overflow = "hidden";
}


// ========================================
// CLOSE IMAGE PREVIEW
// ========================================

function closeModal() {

    imageModal.classList.remove("open");

    document.body.style.overflow = "";

}


// Close button
closeModalButton.addEventListener("click", closeModal);


// Click outside the image
modalBackdrop.addEventListener("click", closeModal);


// Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeModal();
    }

});


// ========================================
// DOWNLOAD IMAGE
// ========================================

downloadButton.addEventListener("click", async () => {

    if (!selectedImage) {
        return;
    }

    const originalText = downloadButton.textContent;

    downloadButton.disabled = true;
    downloadButton.textContent = "Preparing...";

    try {

        const response = await fetch(selectedImage.url);

        if (!response.ok) {
            throw new Error("Image download failed");
        }

        const blob = await response.blob();

        const objectURL = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = objectURL;
        link.download =
            selectedImage.title.replace(/[^a-z0-9]/gi, "-").toLowerCase() + ".jpg";

        document.body.appendChild(link);

        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(objectURL);
        }, 1000);

        showToast("Image download started!");

    } catch (error) {

        // Some image hosts may block browser downloads.
        // Open the original image as a fallback.

        const newWindow = window.open(
            selectedImage.url,
            "_blank",
            "noopener,noreferrer"
        );

        if (newWindow) {
            showToast("Image opened in a new tab. Save it from there.");
        } else {
            showToast("Download blocked. Allow pop-ups and try again.");
        }

    } finally {

        downloadButton.disabled = false;
        downloadButton.textContent = originalText;

    }

});


// ========================================
// RESET SEARCH
// ========================================

resetButton.addEventListener("click", resetSearch);


function resetSearch() {

    searchInput.value = "";

    activeCategory = "all";

    categoryButtons.forEach((button) => {

        button.classList.remove("active");

        if (button.dataset.category === "all") {
            button.classList.add("active");
        }

    });

    displayImages(images);

}


// ========================================
// TOAST NOTIFICATION
// ========================================

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// ========================================
// MOBILE NAVIGATION
// ========================================

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });

});


// ========================================
// CURRENT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ========================================
// INITIALIZE PIXELAI
// ========================================

displayImages(images);

console.log("PixelAI frontend loaded successfully!");
