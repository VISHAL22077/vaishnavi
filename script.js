const heading = document.querySelector('.main-heading');
const text = "For My Love, Vaishnavi";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        const span = document.createElement('span');
        span.textContent = text.charAt(i);
        heading.appendChild(span);
        i++;
        setTimeout(typeWriter, 150);
    }
}

function showLetterContent() {
    const letterParagraphs = document.querySelectorAll('.letter-text p');
    let paragraphIndex = 0;
    const typingSpeed = 50; // Milliseconds per character

    function typeParagraph(pElement, text, charIndex) {
        if (charIndex < text.length) {
            pElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(() => typeParagraph(pElement, text, charIndex), typingSpeed);
        } else {
            // Paragraph finished, move to the next one
            paragraphIndex++;
            if (paragraphIndex < letterParagraphs.length) {
                setTimeout(() => {
                    letterParagraphs[paragraphIndex].style.opacity = 1; // Make paragraph visible before typing
                    typeParagraph(letterParagraphs[paragraphIndex], letterParagraphs[paragraphIndex].dataset.fullText, 0);
                }, 500); // Delay before starting next paragraph
            } else {
                // All typing finished, show close button
                setTimeout(() => {
                    const closeBtn = document.querySelector('.close-letter-bottom-btn');
                    if (closeBtn) {
                        closeBtn.style.opacity = 1;
                        closeBtn.style.transform = 'translateY(0)';
                        closeBtn.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    }
                }, 800);
            }
        }
    }

    // Store full text and clear paragraphs initially
    letterParagraphs.forEach(p => {
        p.dataset.fullText = p.textContent;
        p.textContent = '';
        p.style.opacity = 0; // Ensure they are hidden
    });

    // Start typing the first paragraph
    if (letterParagraphs.length > 0) {
        letterParagraphs[0].style.opacity = 1; // Make first paragraph visible before typing
        typeParagraph(letterParagraphs[0], letterParagraphs[0].dataset.fullText, 0);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const introSplash = document.querySelector('.intro-splash');
    const enterBtn = document.querySelector('#enter-btn');
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const memoriesPrompt = document.querySelector('.memories-prompt');
    const letter = document.querySelector('.letter');
    const closeLetterBtn = document.querySelector('.close-letter-bottom-btn');
    const noBtn = document.querySelector('.no-btn');
    const heartVideo = document.querySelector('#heart-video'); // Get reference to the video element
    const preEntryHeartAnimationContainer = document.querySelector('.pre-entry-heart-animation');
    const backgroundMusic = document.querySelector('#background-music');
    const musicToggle = document.querySelector('#music-toggle');

    let introFinished = false; // Flag to control cursor animation
    let preEntryHeartInterval; // Variable to hold the interval ID
    let musicPlaying = false;
    let musicStarted = false;

    // Try to autoplay music immediately on page load
    function startMusic() {
        if (musicStarted || !backgroundMusic) return;
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().then(() => {
            musicPlaying = true;
            musicStarted = true;
            musicToggle.classList.remove('paused');
        }).catch(() => {
            // Autoplay blocked - will retry on first interaction
        });
    }

    // Attempt autoplay immediately
    startMusic();

    // Fallback: start on first user interaction if autoplay was blocked
    function onFirstInteraction() {
        if (!musicStarted) startMusic();
        document.removeEventListener('click', onFirstInteraction);
        document.removeEventListener('touchstart', onFirstInteraction);
    }
    document.addEventListener('click', onFirstInteraction);
    document.addEventListener('touchstart', onFirstInteraction);

    // Function to create a single pre-entry heart
    function createPreEntryHeart() {
        const heart = document.createElement('div');
        heart.classList.add('pre-entry-heart');
        const size = Math.random() * 30 + 20; // Hearts between 20px and 50px
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`; // Random horizontal position
        heart.style.animationDuration = `${Math.random() * 5 + 5}s`; // Animation duration between 5s and 10s
        heart.style.animationDelay = `${Math.random() * 2}s`; // Random delay for staggered appearance

        preEntryHeartAnimationContainer.appendChild(heart);

        // Remove heart after animation to prevent DOM clutter
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    // Function to create multiple pre-entry hearts in bulk
    function createBulkPreEntryHearts() {
        for (let i = 0; i < 2; i++) { // Create 2 hearts at once for moderate animation
            createPreEntryHeart();
        }
    }

    // Start pre-entry heart animation on load
    preEntryHeartInterval = setInterval(createBulkPreEntryHearts, 300); // Create a bulk of hearts every 300ms for moderate animation

    // Ensure video is hidden initially (CSS also handles this, but good to be explicit)
    if (heartVideo) {
        heartVideo.style.opacity = 0;

        // Preload video to ensure high quality from start
        heartVideo.load();

        heartVideo.onerror = () => {
            console.error("Error loading heart video. Please check the file path and format.");
            // Optionally, add a fallback here, e.g., change background color or show a message
        };

        // Wait for video to be ready to play through without buffering
        heartVideo.addEventListener('canplaythrough', () => {
            console.log("Heart video is ready to play with good quality");
        }, { once: true });
    }

    // Hide main content initially
    const mainContentElements = document.querySelectorAll('header, main, footer');
    mainContentElements.forEach(el => el.classList.add('hidden-content'));

    enterBtn.addEventListener('click', () => {
        enterBtn.remove(); // Remove the button after it's clicked

        clearInterval(preEntryHeartInterval); // Stop pre-entry heart animation

        // Music already started on page load; ensure it's playing
        if (backgroundMusic && !musicPlaying) {
            startMusic();
        }

        if (heartVideo) {
            heartVideo.style.opacity = 1; // Make video visible immediately
            heartVideo.play(); // Start playing the video
        }

        // Allow video to play for 3 seconds before fading out the intro splash
        setTimeout(() => {
            introSplash.style.opacity = 0; // Fade out intro splash

            setTimeout(() => {
                introSplash.style.display = 'none';
                introFinished = true; // Enable cursor animation after intro is gone

                // Fade in main content
                mainContentElements.forEach(el => el.classList.add('visible-content'));

                // Fade out video so it doesn't stay in background
                if (heartVideo) {
                    heartVideo.style.opacity = 0;
                    setTimeout(() => {
                        heartVideo.pause(); // Optional: pause video to save resources
                    }, 1000); // Wait for fade out
                }

                typeWriter(); // Start typing the main heading
            }, 1000); // Match this to the transition duration
        }, 3000); // Video plays for 3 seconds
    });

    // Music toggle functionality
    musicToggle.addEventListener('click', () => {
        if (musicPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.add('paused');
            musicToggle.textContent = '🔇';
            musicPlaying = false;
        } else {
            backgroundMusic.play();
            musicToggle.classList.remove('paused');
            musicToggle.textContent = '🎵';
            musicPlaying = true;
        }
    });

    // Ensure music loops from 35 seconds, not from the beginning
    if (backgroundMusic) {
        backgroundMusic.addEventListener('ended', () => {
            backgroundMusic.currentTime = 0;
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



    // Cursor heart animation
    document.addEventListener('mousemove', (e) => {
        if (!introFinished) return; // Only activate after intro is finished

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

    envelopeWrapper.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-letter-btn')) return;
        if (!envelopeWrapper.classList.contains('open')) {
            envelopeWrapper.classList.add('open');
            setTimeout(() => {
                letter.style.display = 'block';
                showLetterContent(); // Start showing letter content
            }, 500); // Wait for flap animation
        }
    });

    const pageTransitionOverlay = document.querySelector('#page-transition-overlay');
    const transitionTextElement = document.querySelector('.transition-text');
    const yesBtn = document.querySelector('.memories-btn.yes-btn'); // Get reference to the Yes button

    const transitionMessage = "Loading Our Memories...";
    const transitionTypingSpeed = 70;

    function typeTransitionText(element, text, charIndex) {
        if (charIndex < text.length) {
            element.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(() => typeTransitionText(element, text, charIndex), transitionTypingSpeed);
        } else {
            // Text finished typing, now navigate
            setTimeout(() => {
                window.location.href = 'memories.html';
            }, 500); // Short delay after typing before navigating
        }
    }

    if (yesBtn) {
        yesBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default navigation

            // Save music state before navigating
            if (backgroundMusic && musicPlaying) {
                localStorage.setItem('musicPlaying', 'true');
                localStorage.setItem('musicTime', backgroundMusic.currentTime.toString());
            } else {
                localStorage.setItem('musicPlaying', 'false');
            }

            if (pageTransitionOverlay && transitionTextElement) {
                pageTransitionOverlay.classList.add('slide-in'); // Trigger slide-in animation
                transitionTextElement.style.opacity = 1; // Make text visible
                transitionTextElement.textContent = ''; // Clear for typing effect
                setTimeout(() => {
                    typeTransitionText(transitionTextElement, transitionMessage, 0);
                }, 800); // Delay before starting typing on overlay
            } else {
                // Fallback if overlay elements are not found
                window.location.href = 'memories.html';
            }
        });
    }

    const shayariSection = document.querySelector('.shayari-section');
    const shayariOverlay = document.querySelector('.shayari-overlay');
    const closeShayariBtn = document.querySelector('.close-shayari-btn');
    const shayariCards = document.querySelectorAll('.shayari-card');
    const prevShayariBtn = document.querySelector('#prev-shayari');
    const nextShayariBtn = document.querySelector('#next-shayari');
    const currentShayariSpan = document.querySelector('#current-shayari');
    const totalShayariSpan = document.querySelector('#total-shayari');

    let currentShayariIndex = 0;
    const totalShayari = shayariCards.length;

    // Set total count
    if (totalShayariSpan) {
        totalShayariSpan.textContent = totalShayari;
    }

    // Function to update shayari display
    function updateShayariDisplay() {
        shayariCards.forEach((card, index) => {
            card.classList.remove('active', 'prev');
            if (index === currentShayariIndex) {
                card.classList.add('active');
            } else if (index < currentShayariIndex) {
                card.classList.add('prev');
            }
        });

        // Update counter
        if (currentShayariSpan) {
            currentShayariSpan.textContent = currentShayariIndex + 1;
        }

        // Update button states
        if (prevShayariBtn) {
            prevShayariBtn.disabled = currentShayariIndex === 0;
        }
        if (nextShayariBtn) {
            nextShayariBtn.disabled = currentShayariIndex === totalShayari - 1;
        }
    }

    // Previous button
    if (prevShayariBtn) {
        prevShayariBtn.addEventListener('click', () => {
            if (currentShayariIndex > 0) {
                currentShayariIndex--;
                updateShayariDisplay();
            }
        });
    }

    // Next button
    if (nextShayariBtn) {
        nextShayariBtn.addEventListener('click', () => {
            if (currentShayariIndex < totalShayari - 1) {
                currentShayariIndex++;
                updateShayariDisplay();
            }
        });
    }

    // Function to delete letter content with reverse typewriter effect
    function deleteLetterContent() {
        return new Promise((resolve) => {
            const letterContentElements = document.querySelectorAll('.letter-text h2, .letter-text p, .close-letter-bottom-btn');
            // Create a flat array of text nodes/elements to process in reverse
            const elements = Array.from(letterContentElements).reverse();

            async function processElement(index) {
                if (index >= elements.length) {
                    resolve();
                    return;
                }

                const element = elements[index];

                // If it's the button, just fade it out
                if (element.classList.contains('close-letter-bottom-btn')) {
                    element.style.opacity = 0;
                    setTimeout(() => {
                        processElement(index + 1);
                    }, 300);
                    return;
                }

                let text = element.textContent;

                function removeChar() {
                    if (text.length > 0) {
                        text = text.slice(0, -1);
                        element.textContent = text;
                        setTimeout(removeChar, 10); // Very fast deletion speed
                    } else {
                        // Move to next element (previous one in DOM order)
                        processElement(index + 1);
                    }
                }

                removeChar();
            }

            processElement(0);
        });
    }

    closeLetterBtn.addEventListener('click', async () => {
        // Disable button to prevent double clicks
        closeLetterBtn.disabled = true;

        // Wait for deletion animation to finish
        await deleteLetterContent();

        // After deletion, apply reverse pop-out animation
        letter.style.animation = 'letterPopOut 0.5s ease-out forwards';

        // Wait for animation to complete before hiding
        setTimeout(() => {
            letter.style.display = 'none';
            letter.style.animation = ''; // Reset animation for next time
            envelopeWrapper.classList.remove('open');
            // Show prompt asking if user wants to see Shayari
            const shayariPrompt = document.createElement('div');
            shayariPrompt.className = 'shayari-prompt';
            shayariPrompt.innerHTML = `
            <p>Would you like to read some beautiful Shayari? 💕</p>
            <div class="shayari-prompt-options">
                <button class="shayari-prompt-btn yes-shayari-btn">Yes, please! ❤️</button>
                <button class="shayari-prompt-btn no-shayari-btn">Maybe later</button>
            </div>
        `;
            document.querySelector('main').appendChild(shayariPrompt);

            // Fade in the prompt
            setTimeout(() => {
                shayariPrompt.style.opacity = 1;
            }, 100);

            // Handle Yes button
            shayariPrompt.querySelector('.yes-shayari-btn').addEventListener('click', () => {
                shayariPrompt.remove();
                shayariSection.style.display = 'block';
                shayariOverlay.classList.add('show');
                currentShayariIndex = 0;
                updateShayariDisplay();
            });

            // Handle No button
            shayariPrompt.querySelector('.no-shayari-btn').addEventListener('click', () => {
                shayariPrompt.remove();
                memoriesPrompt.hidden = false;
            });

            // Reset opacity for next time (though content is deleted, the data-fullText remains for re-opening if we were to re-implement that)
            document.querySelectorAll('.letter-text p').forEach(p => {
                // We need to restore text content if we want it to be typeable again later, 
                // but current logic just hides it. 
                // Ideally we should reset it from data-fullText if re-opening is supported.
                // For now, let's just ensure opacity is reset.
                p.style.opacity = 0;
            });

            // Restore text content for next time
            const letterHeading = document.querySelector('.letter-text h2');
            if (letterHeading) letterHeading.textContent = "My Dearest Vaishuu❤️,";

            // Re-enable button
            closeLetterBtn.disabled = false;
        }, 500); // Wait for pop-out animation (0.5s)
    });


    closeShayariBtn.addEventListener('click', () => {
        shayariSection.style.display = 'none';
        shayariOverlay.classList.remove('show');
        memoriesPrompt.hidden = false;
    });

    // Close shayari when clicking on overlay
    shayariOverlay.addEventListener('click', () => {
        shayariSection.style.display = 'none';
        shayariOverlay.classList.remove('show');
        memoriesPrompt.hidden = false;
    });

    noBtn.addEventListener('click', () => {
        memoriesPrompt.hidden = true;
    });

    typeWriter();

    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05)';
            item.style.transition = 'transform 0.3s ease';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });
});
