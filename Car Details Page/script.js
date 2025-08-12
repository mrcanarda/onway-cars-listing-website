document.addEventListener("DOMContentLoaded", function () {
    const images = [
        "https://onwaycars.de/wp-content/uploads/2025/08/1-1.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/2.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/03.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/04.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/05.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/06.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/07.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/08.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/09.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/10.webp",
        "https://onwaycars.de/wp-content/uploads/2025/08/11.webp"
    ];

    let currentImageIndex = 0;
    const mainImage = document.getElementById("mainImage");
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const imageCounter = document.getElementById("imageCounter");
    const thumbnailsContainer = document.getElementById("thumbnails");

    function updateMainImage(index) {
        currentImageIndex = index;
        mainImage.src = images[index];
        updateActiveThumbnail();
    }

    function updateActiveThumbnail() {
        document.querySelectorAll(".thumbnail").forEach((thumb, i) => {
            thumb.classList.toggle("active", i === currentImageIndex);
        });
    }

    function openModal() {
        modal.style.display = "flex";
        modalImage.src = images[currentImageIndex];
        imageCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
    }

    function closeModal() {
        modal.style.display = "none";
    }

    function changeImage(offset) {
        currentImageIndex = (currentImageIndex + offset + images.length) % images.length;
        updateMainImage(currentImageIndex);
    }

    function changeModalImage(offset) {
        changeImage(offset);
        modalImage.src = images[currentImageIndex];
        imageCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
    }

    images.forEach((src, index) => {
        const thumb = document.createElement("img");
        thumb.src = src;
        thumb.className = "thumbnail";
        if (index === 0) thumb.classList.add("active");
        thumb.addEventListener("click", () => updateMainImage(index));
        thumbnailsContainer.appendChild(thumb);
    });

    mainImage.addEventListener("click", openModal);
    document.querySelector(".modal-close").addEventListener("click", closeModal);
    document.querySelector(".nav-arrow.prev").addEventListener("click", () => changeImage(-1));
    document.querySelector(".nav-arrow.next").addEventListener("click", () => changeImage(1));
    document.querySelector(".modal-nav.prev").addEventListener("click", () => changeModalImage(-1));
    document.querySelector(".modal-nav.next").addEventListener("click", () => changeModalImage(1));

    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (modal.style.display === "flex") {
            if (e.key === "Escape") closeModal();
            else if (e.key === "ArrowLeft") changeModalImage(-1);
            else if (e.key === "ArrowRight") changeModalImage(1);
        } else {
            if (e.key === "ArrowLeft") changeImage(-1);
            else if (e.key === "ArrowRight") changeImage(1);
        }
    });

    updateMainImage(0);
});
