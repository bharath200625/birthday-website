// =====================================
// CHANDANA'S BIRTHDAY SURPRISE
// =====================================

// Change your passcode here
const SECRET_PASSCODE = "14-12-2008";

let currentSlide = 1;
const totalSlides = 7;

// =====================================
// PASSWORD UNLOCK
// =====================================

function unlock() {
    const enteredPassword =
        document.getElementById("passcode").value;

    const error = document.getElementById("error");

    if (enteredPassword === SECRET_PASSCODE) {

        error.textContent = "";

        document.getElementById("passwordScreen")
            .classList.remove("active");

        document.getElementById("slide1")
            .classList.add("active");

        document.getElementById("navigation")
            .style.display = "flex";

        updateNavigation();

        // Try starting music after the user's click
        const music = document.getElementById("bgMusic");

        music.play().then(() => {
            document.getElementById("musicBtn")
                .textContent = "🎵 Music On";
        }).catch(() => {
            document.getElementById("musicBtn")
                .textContent = "🎵 Play Music";
        });

    } else {
        error.textContent =
            "Oops! That's not the correct passcode. Try again 💗";
    }
}

// Also unlock when Enter is pressed
document.getElementById("passcode")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            unlock();
        }
    });

// =====================================
// SLIDE NAVIGATION
// =====================================

function showSlide(number) {

    if (number < 1 || number > totalSlides) {
        return;
    }

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    currentSlide = number;

    document.getElementById("slide" + currentSlide)
        .classList.add("active");

    updateNavigation();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        showSlide(currentSlide - 1);
    }
}

function updateNavigation() {

    document.getElementById("slideCounter")
        .textContent =
        currentSlide + " / " + totalSlides;

    const buttons =
        document.querySelectorAll(".navigation button");

    buttons[0].disabled = currentSlide === 1;
    buttons[1].disabled = currentSlide === totalSlides;

    buttons[0].style.opacity =
        currentSlide === 1 ? "0.4" : "1";

    buttons[1].style.opacity =
        currentSlide === totalSlides ? "0.4" : "1";
}

// =====================================
// ANIMATED LOVE LETTER
// =====================================

function openLetter() {

    const envelope = document.getElementById("envelope");

    envelope.classList.toggle("open");
}

// =====================================
// PHOTO UPLOAD SYSTEM
// =====================================

const photoUpload =
    document.getElementById("photoUpload");

const photoGrid =
    document.getElementById("photoGrid");

let uploadedPhotos = [];

photoUpload.addEventListener("change", function(event) {

    const files = Array.from(event.target.files);

    const validFiles = files.filter(file =>
        file.type.startsWith("image/")
    );

    if (uploadedPhotos.length + validFiles.length > 30) {
        alert("You can upload up to 30 photos.");
        photoUpload.value = "";
        return;
    }

    validFiles.forEach(file => {

        const photoURL = URL.createObjectURL(file);

        uploadedPhotos.push({
            url: photoURL,
            name: file.name
        });

    });

    displayPhotos();

    // Allow selecting the same file again
    photoUpload.value = "";
});

function displayPhotos() {

    photoGrid.innerHTML = "";

    if (uploadedPhotos.length === 0) {

        photoGrid.innerHTML = `
            <div class="empty-message">
                🌸 Your beautiful memories will appear here 🌸
            </div>
        `;

        return;
    }

    uploadedPhotos.forEach((photo, index) => {

        const card = document.createElement("div");
        card.className = "photo-card";

        const image = document.createElement("img");
        image.src = photo.url;
        image.alt = "Birthday memory " + (index + 1);

        const caption = document.createElement("input");
        caption.type = "text";
        caption.placeholder = "Write a beautiful caption...";

        const removeButton = document.createElement("button");
        removeButton.className = "remove-photo";
        removeButton.textContent = "Remove Photo";

        removeButton.addEventListener("click", () => {
            URL.revokeObjectURL(uploadedPhotos[index].url);

            uploadedPhotos.splice(index, 1);
            displayPhotos();
        });

        card.appendChild(image);
        card.appendChild(caption);
        card.appendChild(removeButton);

        photoGrid.appendChild(card);

    });
}

// =====================================
// BACKGROUND MUSIC
// =====================================

function toggleMusic() {

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (music.paused) {

        music.play().then(() => {
            musicBtn.textContent = "🎵 Music On";
        }).catch(() => {
            musicBtn.textContent = "🎵 Tap to Play";
        });

    } else {

        music.pause();
        musicBtn.textContent = "🔇 Music Off";

    }
}

// =====================================
// FLOATING HEART ANIMATION
// =====================================

const heartsContainer =
    document.getElementById("hearts");

const heartSymbols = ["💗", "💕", "💖", "🌸", "✨"];

for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDelay =
        Math.random() * 9 + "s";

    heart.style.animationDuration =
        (7 + Math.random() * 8) + "s";

    heartsContainer.appendChild(heart);
}

// SORRY SLIDE FINAL MESSAGE

function showSorryMessage() {
    const message = document.getElementById("sorryFinalMessage");

    message.textContent =
        "No matter what happens, I will always wish for your happiness. You deserve love, respect and endless smiles. I'm truly sorry PAA,Mituu PAA.🫶";

    message.style.animation = "none";
    void message.offsetWidth;
    message.style.animation = "sorryFade 1s ease";
}


// =====================================
// FINAL BIRTHDAY CONFETTI
// =====================================

let confettiAnimation = null;

function celebrate() {

    const canvas =
        document.getElementById("confetti");

    const ctx = canvas.getContext("2d");

    const finalMessage =
        document.getElementById("finalMessage");

    finalMessage.classList.add("show");

    const cake = document.getElementById("cake");

    cake.textContent = "🎂✨";

    if (confettiAnimation !== null) {
        cancelAnimationFrame(confettiAnimation);
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scale = window.devicePixelRatio || 1;

    canvas.width = width * scale;
    canvas.height = height * scale;

    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const colors = [
        "#ff4081",
        "#ffb6c1",
        "#ffd700",
        "#ffffff",
        "#c77dff",
        "#ff69b4"
    ];

    const particles = [];

    for (let i = 0; i < 180; i++) {

        particles.push({
            x: Math.random() * width,
            y: -Math.random() * height,
            size: Math.random() * 8 + 3,
            speed: Math.random() * 4 + 2,
            rotation: Math.random() * 360,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });

    }

    const startTime = performance.now();

    function animate(now) {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            particle.y += particle.speed;
            particle.x += Math.sin(particle.rotation) * 1.5;
            particle.rotation += 0.03;

            ctx.save();

            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation);

            ctx.fillStyle = particle.color;

            ctx.fillRect(-particle.size / 2, -particle.size / 2,
                particle.size,
                particle.size
            );

            ctx.restore();

            if (particle.y > height + 20) {
                particle.y = -20;
                particle.x = Math.random() * width;
            }

        });

        if (now - startTime < 7000) {
            confettiAnimation =
                requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, width, height);
            confettiAnimation = null;
        }
    }

    confettiAnimation =
        requestAnimationFrame(animate);
}
