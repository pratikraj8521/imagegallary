document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const filterButtons = document.querySelectorAll('.filters button');

    let currentImageIndex = 0;
    let filteredImages = Array.from(galleryItems); // Store currently visible images

    // Open Lightbox
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.style.display = 'flex';
    }

    // Update Lightbox Image
    function updateLightboxImage() {
        if (filteredImages.length > 0) {
            const imageUrl = filteredImages[currentImageIndex].querySelector('img').src;
            lightboxImg.src = imageUrl;
        }
    }

    // Close Lightbox
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Previous Image
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
        updateLightboxImage();
    });

    // Next Image
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
        updateLightboxImage();
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            } else if (e.key === 'Escape') {
                closeBtn.click();
            }
        }
    });

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');

            const filter = button.dataset.filter;
            filteredImages = []; // Reset filtered images array

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block'; // Show item
                    filteredImages.push(item); // Add to filtered list
                } else {
                    item.style.display = 'none'; // Hide item
                }
            });
        });
    });

    // Initialize gallery item click listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Find the index of the clicked item within the currently filtered images
            const currentItemIndex = filteredImages.indexOf(item);
            if (currentItemIndex !== -1) {
                openLightbox(currentItemIndex);
            }
        });
    });

    // Initial filter to show all images
    document.querySelector('.filters button[data-filter="all"]').click();
});