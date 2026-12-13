/* =====================================
   FOR SHIREEN ❤️
   Application Interactivity
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("For Shireen initialized successfully ❤️");

    // =====================================
    // 1. OPEN MY HEART BUTTON
    // =====================================

    const startButton = document.getElementById("startButton");
    const memoriesSection = document.getElementById("memories");

    if (startButton && memoriesSection) {

        startButton.addEventListener("click", () => {

            memoriesSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            createHeartAnimation();

        });

    }

    // =====================================
    // 2. LOAD ALL 21 PHOTOGRAPHS
    // =====================================

    const photoGallery = document.getElementById("photoGallery");
    const totalPhotos = 21;

    let loadedPhotos = 0;
    let failedPhotos = 0;

    const photos = Array.from(
        { length: totalPhotos },
        (_, index) => `photo-${index + 1}.jpg.jpeg`
    );

    if (photoGallery) {

        photoGallery.innerHTML = "";

        const photoCounter = document.createElement("p");

        photoCounter.className = "photo-counter";
        photoCounter.textContent = `Loading ${totalPhotos} memories...`;

        photoGallery.parentElement.insertBefore(
            photoCounter,
            photoGallery
        );

        function updatePhotoCounter() {

            const completedPhotos = loadedPhotos + failedPhotos;

            if (completedPhotos === totalPhotos) {

                photoCounter.textContent =
                    `${loadedPhotos} of ${totalPhotos} memories loaded ❤️`;

                if (failedPhotos > 0) {
                    console.warn(`${failedPhotos} photographs failed to load.`);
                }

            } else {

                photoCounter.textContent =
                    `Loading memories... ${completedPhotos}/${totalPhotos}`;

            }

        }

        photos.forEach((photo, index) => {

            const photoCard = document.createElement("div");
            photoCard.className = "photo-card";

            const image = document.createElement("img");

            image.src = `images/our-photos/${photo}`;
            image.alt = `Our special memory ${index + 1}`;
            image.loading = "eager";
            image.decoding = "async";

            image.onload = () => {

                loadedPhotos++;

                photoCard.classList.add("photo-loaded");

                updatePhotoCounter();

                console.log(`Loaded successfully: ${photo}`);

            };

            image.onerror = () => {

                failedPhotos++;

                console.error(`Could not load photograph: ${photo}`);

                photoCard.innerHTML = `
                    <div class="photo-placeholder">
                        <span>♡</span>
                        <p>Memory ${index + 1}</p>
                    </div>
                `;

                updatePhotoCounter();

            };

            photoCard.appendChild(image);
            photoGallery.appendChild(photoCard);

        });

    } else {

        console.error("Photo gallery element not found!");

    }
        // =====================================
    // 3. INTERACTIVE PHOTO GALLERY
    // =====================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");

    const closeLightbox = document.getElementById("closeLightbox");
    const prevPhoto = document.getElementById("prevPhoto");
    const nextPhoto = document.getElementById("nextPhoto");

    let currentPhotoIndex = 0;
    let galleryImages = [];

    function refreshGalleryImages() {

        galleryImages = Array.from(
            photoGallery.querySelectorAll(".photo-card img")
        ).filter(image => image.complete && image.naturalWidth > 0);

    }

    function openLightbox(index) {

        refreshGalleryImages();

        if (!galleryImages.length) return;

        currentPhotoIndex = index;

        showLightboxPhoto();

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

    }

    function showLightboxPhoto() {

        const image = galleryImages[currentPhotoIndex];

        if (!image) return;

        lightboxImage.style.opacity = "0";

        setTimeout(() => {

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightboxCaption.textContent =
                `A beautiful memory ❤️`;

            lightboxCounter.textContent =
                `${currentPhotoIndex + 1} of ${galleryImages.length}`;

            lightboxImage.style.opacity = "1";

        }, 120);

    }

    function closePhotoViewer() {

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

    }

    function showNextPhoto() {

        if (!galleryImages.length) return;

        currentPhotoIndex =
            (currentPhotoIndex + 1) % galleryImages.length;

        showLightboxPhoto();

    }

    function showPreviousPhoto() {

        if (!galleryImages.length) return;

        currentPhotoIndex =
            (currentPhotoIndex - 1 + galleryImages.length)
            % galleryImages.length;

        showLightboxPhoto();

    }

    // Open photograph when clicked

    if (photoGallery && lightbox) {

        photoGallery.addEventListener("click", (event) => {

            const clickedImage = event.target.closest(".photo-card img");

            if (!clickedImage) return;

            refreshGalleryImages();

            const index = galleryImages.indexOf(clickedImage);

            if (index !== -1) {
                openLightbox(index);
            }

        });

    }

    // Close button

    closeLightbox.addEventListener("click", closePhotoViewer);

    // Previous and next buttons

    prevPhoto.addEventListener("click", showPreviousPhoto);

    nextPhoto.addEventListener("click", showNextPhoto);

    // Close when clicking outside the image

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closePhotoViewer();
        }

    });

    // Keyboard navigation

    document.addEventListener("keydown", (event) => {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closePhotoViewer();
        }

        if (event.key === "ArrowRight") {
            showNextPhoto();
        }

        if (event.key === "ArrowLeft") {
            showPreviousPhoto();
        }

    });
    // =====================================
// 4. MOBILE SWIPE NAVIGATION
// =====================================

let touchStartX = 0;
let touchStartY = 0;

const swipeThreshold = 50;

lightbox.addEventListener("touchstart", (event) => {

    if (!lightbox.classList.contains("active")) return;

    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


lightbox.addEventListener("touchend", (event) => {

    if (!lightbox.classList.contains("active")) return;

    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    // Ignore vertical scrolling gestures

    if (Math.abs(differenceX) < swipeThreshold) return;

    if (Math.abs(differenceX) <= Math.abs(differenceY)) return;

    // Swipe left: next photograph

    if (differenceX < 0) {
        showNextPhoto();
    }

    // Swipe right: previous photograph

    else {
        showPreviousPhoto();
    }

}, { passive: true });

    // =====================================
    // 3. REVEAL SECTIONS WHEN SCROLLING
    // =====================================

    const sections = document.querySelectorAll(".content-section");

    console.log("Sections found:", sections.length);

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                    console.log(`Section revealed: ${entry.target.id}`);

                }

            });

        }, {
            threshold: 0.05
        });

        sections.forEach((section) => {
            observer.observe(section);
        });

    } else {

        sections.forEach((section) => {
            section.classList.add("visible");
        });

    }

    // =====================================
    // 4. REASONS CARDS ANIMATION
    // =====================================

    const reasonCards = document.querySelectorAll(".reason-card");

    reasonCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 100}ms`;

    });

    // =====================================
    // 5. FLOATING HEART ANIMATION
    // =====================================

    function createHeartAnimation() {

        for (let i = 0; i < 12; i++) {

            const heart = document.createElement("span");

            heart.innerHTML = "♥";
            heart.style.position = "fixed";
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = "75vh";
            heart.style.color = "#bd8294";
            heart.style.fontSize = "20px";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "9999";
            heart.style.transition = "all 2s ease-out";

            document.body.appendChild(heart);

            setTimeout(() => {

                heart.style.top = "20vh";
                heart.style.opacity = "0";

                heart.style.transform =
                    `translateX(${Math.random() * 100 - 50}px) scale(1.8)`;

            }, 50);

            setTimeout(() => {

                heart.remove();

            }, 2200);

        }

    }

    // =====================================
    // 6. FINAL INITIALIZATION
    // =====================================

    console.log(`Total photographs registered: ${totalPhotos}`);

    console.log("All application components initialized ❤️");

});