console.log("Portfolio loaded");

const roles = ["graphic designer", "3d artist", "video editor", "motion artist"];
let currentRoleIndex = 0;
const roleElement = document.querySelector('.hero-roles');

if (roleElement) {
    setInterval(() => {
        // Change text instantly
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        roleElement.textContent = roles[currentRoleIndex];
    }, 500); // Change every 0.5 seconds as requested
}

// Hamburger Menu Logic
const hamburgerMenu = document.getElementById('hamburgerMenu');
const menuOverlay = document.getElementById('menuOverlay');

if (hamburgerMenu && menuOverlay) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
    });
}

// Project Slideshow
const slideshowImage = document.getElementById('project-slideshow');

if (slideshowImage) {
    const images = [
        "assets/works/shop.jpg",
        "assets/works/neon-tokyo-vending.jpg",
        "assets/works/neon-tokyo-lights.jpg",
        "assets/works/neon-tokyo-ac.jpg",
        "assets/works/neon-tokyo-signs.jpg",
        "assets/works/neon-tokyo-gameboy.jpg"
    ];

    let currentImageIndex = 0;

    setInterval(() => {
        // Fade out
        slideshowImage.classList.add('hidden');

        setTimeout(() => {
            // Change image
            currentImageIndex = (currentImageIndex + 1) % images.length;
            slideshowImage.src = images[currentImageIndex];

            // Fade in
            slideshowImage.classList.remove('hidden');
        }, 300); // Wait for fade out transition

    }, 1500); // Change every 1.5 seconds
}

// Organic Interior Slideshow
const slideshowImageOrganic = document.getElementById('project-slideshow-organic');

if (slideshowImageOrganic) {
    const imagesOrganic = [
        "assets/works/lamp.jpg",
        "assets/works/organic-vases.jpg",
        "assets/works/organic-table-detail.jpg",
        "assets/works/organic-stool.jpg",
        "assets/works/organic-wide.jpg"
    ];

    let currentImageIndexOrganic = 0;

    setInterval(() => {
        // Fade out
        slideshowImageOrganic.classList.add('hidden');

        setTimeout(() => {
            // Change image
            currentImageIndexOrganic = (currentImageIndexOrganic + 1) % imagesOrganic.length;
            slideshowImageOrganic.src = imagesOrganic[currentImageIndexOrganic];

            // Fade in
            slideshowImageOrganic.classList.remove('hidden');
        }, 300); // Wait for fade out transition

    }, 1500); // Change every 1.5 seconds
}

// Glass Chess Slideshow
const slideshowImageChess = document.getElementById('project-slideshow-chess');

if (slideshowImageChess) {
    const imagesChess = [
        "assets/works/chess.png",
        "assets/works/glass-chess-1.png",
        "assets/works/glass-chess-2.png",
        "assets/works/glass-chess-3.png",
        "assets/works/glass-chess-4.png"
    ];

    let currentImageIndexChess = 0;

    setInterval(() => {
        // Fade out
        slideshowImageChess.classList.add('hidden');

        setTimeout(() => {
            // Change image
            currentImageIndexChess = (currentImageIndexChess + 1) % imagesChess.length;
            slideshowImageChess.src = imagesChess[currentImageIndexChess];

            // Fade in
            slideshowImageChess.classList.remove('hidden');
        }, 300); // Wait for fade out transition

    }, 1500); // Change every 1.5 seconds
}
