/* -------------------- PASSWORD SYSTEM -------------------- */

// Set your password here
const correctPassword = "moshi moshi";  // <<<< CHANGE THIS

document.getElementById("passwordBtn").onclick = function() {
    const input = document.getElementById("passwordInput").value;

    if (input === correctPassword) {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainPage").classList.remove("hidden");
    } else {
        document.getElementById("passwordError").innerHTML = "Wrong password 😢";
    }
};



/* -------------------- PROPOSAL BUTTONS -------------------- */

document.getElementById("yesBtn").onclick = function() {
    document.getElementById("reply").innerHTML = " I love you.";
};

// MOVING NO BUTTON
document.getElementById("noBtn").onmouseover = function() {
    const button = document.getElementById("noBtn");

    const x = Math.random() * window.innerWidth * 0.7;
    const y = Math.random() * window.innerHeight * 0.7;

    button.style.left = x + "px";
    button.style.top = y + "px";
};
