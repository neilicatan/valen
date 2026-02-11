const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const headerText = document.getElementById('headerText');
const mainImage = document.getElementById('mainImage');

// Funny messages for the 'No' button
const noMessages = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

let messageIndex = 0;

// Logic for the 'No' button running away
noBtn.addEventListener('mouseover', () => {
    const margin = 50;
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - margin);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - margin);

    noBtn.style.position = 'fixed'; // Use fixed to position relative to viewport
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Change text slightly
    messageIndex = (messageIndex + 1) % noMessages.length;
    noBtn.innerText = noMessages[messageIndex];

    // Make Yes button grow
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.2}px`;
});

noBtn.addEventListener('click', () => {
    // Same logic as mouseover for mobile/touch
    const margin = 50;
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - margin);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - margin);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    messageIndex = (messageIndex + 1) % noMessages.length;
    noBtn.innerText = noMessages[messageIndex];

    // Make Yes button grow
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.2}px`;
});

// Logic for the 'Yes' button
yesBtn.addEventListener('click', () => {
    // Show confetti
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Make it continuous for a bit
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // Update Text and Image
    headerText.innerText = "Yay! I knew you would say yes! ❤️";
    // Cute excited bear or similar
    mainImage.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5&ep=v1_gifs_search&rid=giphy.gif&ct=g"; // Placeholder, maybe swap to a happy gif
    // Actually let's use a specific cute happy gif
    mainImage.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";

    // Hide buttons
    document.querySelector('.buttons').style.display = 'none';

    // Show the acceptance modal
    const modal = document.getElementById('acceptanceModal');
    modal.classList.remove('hidden');
    modal.style.display = 'block'; // Ensure it's visible block-level

    // Handle PDF Generation
    document.getElementById('generatePdfBtn').addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const name = "My Baby";
        const date = "February 14, 2026";
        const food = document.getElementById('foodInput').value || "Something Yummy";
        const movie = document.getElementById('movieInput').value || "Something Romantic";

        // Add fun design to PDF
        doc.setFillColor(255, 235, 238); // Pink background
        doc.rect(0, 0, 210, 297, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(194, 24, 91);
        doc.text("Official Valentine's Date Contract", 105, 40, null, null, "center");

        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text(`This certifies that`, 105, 60, null, null, "center");

        doc.setFontSize(20);
        doc.setTextColor(216, 27, 96);
        doc.text(name, 105, 70, null, null, "center");

        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.text(`Has agreed to a date on:`, 105, 85, null, null, "center");
        doc.setFontSize(18);
        doc.text(date, 105, 95, null, null, "center");

        // Food and Movie details
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text(`We will be eating:`, 105, 115, null, null, "center");
        doc.setFontSize(16);
        doc.setTextColor(216, 27, 96);
        doc.text(food, 105, 125, null, null, "center");

        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text(`We will be watching:`, 105, 140, null, null, "center");
        doc.setFontSize(16);
        doc.setTextColor(216, 27, 96);
        doc.text(movie, 105, 150, null, null, "center");

        // Link
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text("Virtual Venue: https://meet.google.com/huh-bqam-zyt", 105, 170, null, null, "center");

        // Footer / Instruction
        doc.text("Signed and Sealed with a Kiss :********", 105, 190, null, null, "center");

        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text("(Please take a screenshot of this contract and send it to me!)", 105, 200, null, null, "center");

        doc.save("Valentine_Date_Contract.pdf");
    });
});
