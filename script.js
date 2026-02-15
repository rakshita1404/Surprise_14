const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const messageText = document.getElementById('messageText');
const messageContainer = document.getElementById('messageContainer');

const messages = [
    "Are you sure? 🥺",
    "Really? Think again! 😣",
    "Surely not? 😩",
    "Give it another thought! 🤔",
    "Are you absolutely certain? 🤨",
    "This could be a mistake! 😨",
    "Have a heart da! 💔",
    "Change your mind? ❤️",
    "Wouldn't you reconsider me? 🥺",
    "Is that your final answer ahh? 😭",
    "You're breaking my heart! 💔"
];

let messageIndex = 0;

const bgMusic = document.getElementById('bgMusic');
const noSound = document.getElementById('noSound');
let musicPlayed = false;

if (noBtn) {
    noBtn.addEventListener('click', () => {
        if (!musicPlayed && bgMusic) {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicPlayed = true;
        }

        // Play "No" sound effect
        if (noSound) {
            noSound.currentTime = 0; // Rewind to start if already playing
            noSound.play().catch(e => console.log("No sound play failed:", e));
        }

        // ... rest of noBtn logic ...
        const currentMessage = messages[messageIndex];
        messageText.textContent = currentMessage;
        messageContainer.classList.remove('hidden');

        noBtn.classList.add('shake');
        setTimeout(() => {
            noBtn.classList.remove('shake');
        }, 500);

        const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);

        if (messageIndex >= 10) {
            window.location.href = 'yes.html';
        } else {
            yesBtn.style.fontSize = `${currentSize * 1.2}px`;
        }

        messageIndex = (messageIndex + 1) % messages.length;
    });
}

const yesSound = document.getElementById('yesSound');

if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        if (yesSound) {
            yesSound.play().catch(e => console.log("Yes sound play failed:", e));
        }

        // Delay redirect to let sound play
        setTimeout(() => {
            window.location.href = 'yes.html';
        }, 3000); // 3 second delay
    });
}

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);

// Add shake animation style dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0% { transform: translateX(0); }
        25% { transform: translateX(-5px) rotate(-5deg); }
        50% { transform: translateX(5px) rotate(5deg); }
        75% { transform: translateX(-5px) rotate(-5deg); }
        100% { transform: translateX(0); }
    }
    .shake {
        animation: shake 0.5s ease-in-out;
    }
`;
document.head.appendChild(style);

/* Gallery Logic */
const memories = {
    'date1': [
        'card1/img1.jpg',
        'card1/img2.jpg',
        'card1/img3.jpg',
        'card1/img4.jpg',
        'card1/img5.jpg',
        'card1/img6.jpg',
        'card1/img7.jpg',
        'card1/img8.jpg',
        'card1/img9.jpg',
        'card1/img10.jpg'
    ],
    'funny': [
        'card2/img1.jpg',
        'card2/img2.jpg',
        'card2/img3.jpg',
        'card2/img4.jpg',
        'card2/img5.jpg',
        'card2/img6.jpg',
        'card2/img7.jpg',
        'card2/img8.jpg',
        'card2/img9.jpg',
        'card2/img10.jpg'
    ],
    'final': [
        'finalcard/img1.jpg',
        'finalcard/img2.jpg',
        'finalcard/img3.jpg',
        'finalcard/img4.jpg'
    ]
};

let currentGallery = [];
let currentIndex = 0;
const galleryModal = document.getElementById('galleryModal');
const galleryImage = document.getElementById('galleryImage');

function openGallery(memoryKey) {
    currentGallery = memories[memoryKey];
    currentIndex = 0;
    updateImage();

    // Play card specific audio
    if (memoryKey === 'date1') {
        const audio = document.getElementById('card1Audio');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Card 1 audio failed:", e));
        }
    } else if (memoryKey === 'funny') {
        const audio = document.getElementById('card2Audio');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log("Card 2 audio failed:", e));
        }
    }

    if (galleryModal) {
        galleryModal.classList.remove('hidden');
        galleryModal.style.display = "flex"; // Ensure flex display
    }
}

function closeGallery() {
    if (galleryModal) {
        galleryModal.classList.add('hidden');
        galleryModal.style.display = "none";
    }
}

function changeSlide(direction) {
    currentIndex += direction;
    if (currentIndex >= currentGallery.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = currentGallery.length - 1;
    }
    updateImage();
}

function updateImage() {
    if (currentGallery.length > 0) {
        galleryImage.src = currentGallery[currentIndex];
    }
}

// Close modal when clicking outside content
window.onclick = function (event) {
    if (event.target == galleryModal) {
        closeGallery();
    }
}



// Final Section BGM Logic
const finalSection = document.getElementById('finalSection');
const finalBgm = document.getElementById('finalBgm');

if (finalSection && finalBgm) {
    console.log("Final BGM logic initialized");
    finalSection.addEventListener('mouseenter', () => {
        console.log("Mouse enter - playing BGM");
        finalBgm.volume = 1.0;
        finalBgm.play().catch(e => console.log("Final BGM play failed:", e));
    });

    finalSection.addEventListener('mouseleave', () => {
        console.log("Mouse leave - pausing BGM");
        finalBgm.pause();
        finalBgm.currentTime = 0; // Reset to start
    });
} else {
    console.log("Final section or BGM not found");
}

/* Testimonial Slider Logic (Manual Navigation) */
const testimonialWrapper = document.getElementById('testimonialWrapper');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');

if (testimonialWrapper) {
    let slideIndex = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;

    function updateSlider() {
        testimonialWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;
    }

    function nextSlide() {
        slideIndex++;
        if (slideIndex >= totalSlides) {
            slideIndex = 0;
        }
        updateSlider();
    }

    function prevSlide() {
        slideIndex--;
        if (slideIndex < 0) {
            slideIndex = totalSlides - 1;
        }
        updateSlider();
    }

    // Event Listeners for arrow buttons
    if (nextBtn) nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent bubbling to container click
        nextSlide();
    });

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevSlide();
    });

    // Event Listener for clicking the card itself to advance
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach(card => {
        card.addEventListener('click', nextSlide);
    });
}
