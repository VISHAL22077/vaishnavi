document.addEventListener('DOMContentLoaded', () => {
    const backgroundMusic = document.querySelector('#background-music');
    const musicToggle = document.querySelector('#music-toggle');
    let musicPlaying = false;

    // Restore music state from localStorage
    const savedMusicPlaying = localStorage.getItem('musicPlaying');
    const savedMusicTime = localStorage.getItem('musicTime');

    if (backgroundMusic && savedMusicPlaying === 'true') {
        if (savedMusicTime) {
            backgroundMusic.currentTime = parseFloat(savedMusicTime);
        }
        backgroundMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.classList.remove('paused');
        }).catch(error => {
            console.log('Music autoplay prevented:', error);
        });
    } else if (savedMusicPlaying === 'false') {
        musicToggle.classList.add('paused');
        musicToggle.textContent = '🔇';
    }

    // Music toggle functionality
    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (musicPlaying) {
                backgroundMusic.pause();
                musicToggle.classList.add('paused');
                musicToggle.textContent = '🔇';
                musicPlaying = false;
                localStorage.setItem('musicPlaying', 'false');
            } else {
                backgroundMusic.play();
                musicToggle.classList.remove('paused');
                musicToggle.textContent = '🎵';
                musicPlaying = true;
                localStorage.setItem('musicPlaying', 'true');
            }
        });
    }

    // Ensure music loops from 35 seconds, not from the beginning
    if (backgroundMusic) {
        backgroundMusic.addEventListener('ended', () => {
            backgroundMusic.currentTime = 35;
            if (musicPlaying) {
                backgroundMusic.play();
            }
        });

        // Update localStorage with current time periodically
        setInterval(() => {
            if (musicPlaying) {
                localStorage.setItem('musicTime', backgroundMusic.currentTime.toString());
            }
        }, 1000);
    }

    // Cursor heart animation for memories.html
    document.addEventListener('mousemove', (e) => {
        const heart = document.createElement('div');
        heart.classList.add('cursor-heart');
        const size = Math.random() * 15 + 5; // Hearts between 5px and 20px
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${e.clientX - size / 2}px`;
        heart.style.top = `${e.clientY - size / 2}px`;
        document.body.appendChild(heart);

        // Remove heart after animation
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    });

    // Gallery Entry Animation
    const gallerySection = document.querySelector('.photo-gallery');
    if (gallerySection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    gallerySection.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, {
            threshold: 0.2 // Trigger when 20% of the section is visible
        });
        observer.observe(gallerySection);
    }

    // Carousel Rotation Controls with Mouse Drag
    const carouselContainer = document.querySelector('#carouselContainer');
    const carouselSpinner = document.querySelector('#carouselSpinner');

    if (carouselContainer && carouselSpinner) {
        let rotationX = 0;
        let rotationY = 0;
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let startRotationX = 0;
        let startRotationY = 0;
        let hasInteracted = false;
        let resetTimer = null;

        function updateRotation() {
            carouselSpinner.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
        }

        function resetToOriginalPosition() {
            // Smoothly animate back to original position
            carouselSpinner.style.transition = 'transform 1s ease-in-out';
            rotationX = 0;
            rotationY = 0;
            updateRotation();

            // Remove transition after animation completes
            setTimeout(() => {
                carouselSpinner.style.transition = '';
            }, 1000);
        }

        function startResetTimer() {
            // Clear any existing timer
            if (resetTimer) {
                clearTimeout(resetTimer);
            }

            // Set new timer to reset after 3 seconds
            resetTimer = setTimeout(() => {
                resetToOriginalPosition();
            }, 3000);
        }

        // Mouse down event
        carouselContainer.addEventListener('mousedown', function (e) {
            // Don't interfere with image clicks for zoom
            if (e.target.tagName === 'IMG') {
                return;
            }

            // Disable auto-rotation on first interaction
            if (!hasInteracted) {
                carouselSpinner.style.animation = 'none';
                hasInteracted = true;
            }

            // Clear reset timer while dragging
            if (resetTimer) {
                clearTimeout(resetTimer);
            }

            isDragging = true;
            startX = e.pageX;
            startY = e.pageY;
            startRotationX = rotationX;
            startRotationY = rotationY;

            e.preventDefault();
        });

        // Mouse move event
        window.addEventListener('mousemove', function (e) {
            if (!isDragging) return;

            const deltaX = e.pageX - startX;
            const deltaY = e.pageY - startY;

            rotationY = startRotationY + (deltaX * 0.5);
            rotationX = startRotationX - (deltaY * 0.5);

            updateRotation();
        });

        // Mouse up event
        window.addEventListener('mouseup', function () {
            if (isDragging) {
                isDragging = false;
                // Start timer to reset position after 3 seconds
                startResetTimer();
            }
        });

        // Prevent image dragging
        carouselContainer.addEventListener('dragstart', function (e) {
            e.preventDefault();
        });
    }

    // Image Zoom Functionality
    const carouselImages = document.querySelectorAll('.carousel-item img');
    const imageZoomOverlay = document.querySelector('#imageZoomOverlay');
    const zoomedImage = document.querySelector('#zoomedImage');
    const zoomCloseBtn = document.querySelector('#zoomCloseBtn');

    // Add click event to all carousel images
    carouselImages.forEach(img => {
        img.addEventListener('click', () => {
            zoomedImage.src = img.src;
            zoomedImage.alt = img.alt;
            imageZoomOverlay.classList.add('show');
        });
    });

    // Close zoom on close button click
    if (zoomCloseBtn) {
        zoomCloseBtn.addEventListener('click', () => {
            imageZoomOverlay.classList.remove('show');
        });
    }

    // Close zoom on overlay click
    if (imageZoomOverlay) {
        imageZoomOverlay.addEventListener('click', (e) => {
            if (e.target === imageZoomOverlay) {
                imageZoomOverlay.classList.remove('show');
            }
        });
    }

    // Close zoom on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageZoomOverlay.classList.contains('show')) {
            imageZoomOverlay.classList.remove('show');
        }
    });
});
