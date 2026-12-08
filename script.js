
/* Runaway Thank You button */

const runaway = document.getElementById("runaway");

runaway.addEventListener("mouseenter", moveButton);
runaway.addEventListener("touchstart", moveButton);

function moveButton() {
    const buttonWidth = runaway.offsetWidth;
    const buttonHeight = runaway.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;

    const randomX = Math.random() * Math.max(maxX, 0);
    const randomY = Math.random() * Math.max(maxY, 0);

    runaway.style.position = "fixed";
    runaway.style.left = randomX + "px";
    runaway.style.top = randomY + "px";
    runaway.style.transform = "none";
}


/* Open the birthday surprise */

function showSurprise() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("surprise").style.display = "block";
}


/* Open a selected section */

function openSection(sectionId) {
    document.querySelector(".chapter-menu").style.display = "none";

    document.querySelectorAll(".surprise-content").forEach(section => {
        section.style.display = "none";
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.style.display = "block";
    }

    if (sectionId === "guessWho") {
        currentMessageIndex = 0;
        showGuessMessage();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* Return to Chapter 20 menu */

function backToMenu() {
    document.querySelectorAll(".surprise-content").forEach(section => {
        section.style.display = "none";
    });

    document.querySelector(".chapter-menu").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Automatically create all 77 memory cards */

const memoryGallery = document.getElementById("memoryGallery");

if (memoryGallery) {

    for (let i = 1; i <= 70; i++) {

        const card = document.createElement("div");
        card.className = "memory-card";

        const image = document.createElement("img");

        image.src = `images/memory${i}.jpg`;
        image.alt = `Memory ${i}`;

        // Hide missing images and show a cute placeholder
        image.onerror = function () {
            this.style.display = "none";
            card.classList.add("no-photo");
        };

        const caption = document.createElement("p");

        caption.textContent = "♡";

        card.appendChild(image);
        card.appendChild(caption);

        memoryGallery.appendChild(card);
    }
}
