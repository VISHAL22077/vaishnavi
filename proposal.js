document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.querySelector('#yesBtn');
    const noBtn = document.querySelector('#noBtn');
    const proposalButtons = document.querySelector('.proposal-buttons');
    const proposalMessage = document.querySelector('.proposal-message');
    const responseMessage = document.querySelector('#responseMessage');
    const heartsBackground = document.querySelector('.hearts-background');

    // Create floating hearts in background
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.fontSize = `${Math.random() * 30 + 20}px`;
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.bottom = '-50px';
        heart.style.opacity = '0.6';
        heart.style.animation = `floatHeart ${Math.random() * 3 + 4}s linear`;
        heartsBackground.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }

    // Create hearts periodically
    setInterval(createFloatingHeart, 500);

    // Yes button click
    yesBtn.addEventListener('click', () => {
        proposalButtons.style.display = 'none';
        proposalMessage.style.display = 'none';
        responseMessage.hidden = false;

        // Create celebration hearts
        createCelebrationHearts();

        // Show ring video after 3 seconds
        setTimeout(() => {
            const ringVideoContainer = document.querySelector('#ringVideoContainer');
            const ringVideo = document.querySelector('#ringVideo');

            if (ringVideoContainer && ringVideo) {
                // Ensure video is preloaded
                ringVideo.load();

                ringVideoContainer.classList.add('show'); // Show video container

                // Play video
                ringVideo.play().catch(error => {
                    console.log('Video autoplay prevented:', error);
                });
            }
        }, 3000);
    });

    // No button - make it run away when clicked!
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();

        // Get button dimensions
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Calculate safe boundaries with margins
        const margin = 20; // Minimum distance from edges
        const maxX = window.innerWidth - btnWidth - margin;
        const maxY = window.innerHeight - btnHeight - margin;

        // Generate random position within safe boundaries
        const randomX = Math.max(margin, Math.random() * maxX);
        const randomY = Math.max(margin, Math.random() * maxY);

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.transition = 'all 0.3s ease';
    });

    function createCelebrationHearts() {
        const celebrationContainer = document.querySelector('.celebration-hearts');

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'absolute';
                heart.style.fontSize = `${Math.random() * 40 + 20}px`;
                heart.style.left = `${Math.random() * 100}%`;
                heart.style.top = '100%';
                heart.style.animation = `floatHeart ${Math.random() * 2 + 3}s ease-out`;
                celebrationContainer.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, i * 100);
        }
    }
});
