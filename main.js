// Floating hearts
for (let i = 0; i < 12; i++) {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDelay = Math.random() * 5 + "s";
  document.body.appendChild(heart);
}

// LIVE CLOCK (Section 1)
function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText =
    "Right now (" +
    now.toLocaleTimeString() +
    "), somewhere in the world, I’m thinking of you.";
}
setInterval(updateClock, 1000);

// Reveal cards
function reveal(id) {
  document.getElementById(id).classList.toggle("hidden");
}

// Password check
function checkPassword() {
  const input = document.getElementById("secret").value.toLowerCase();
  if (input === "baby" || input === "jaan") {
    document.getElementById("locked").classList.add("hidden");
    document.getElementById("unlocked").classList.remove("hidden");
  } else {
    alert("Only you know this.");
  }
}

// NO button logic
function dodge(btn) {
  btn.style.position = "absolute";
  btn.style.left = Math.random() * 80 + "vw";
  btn.style.top = Math.random() * 80 + "vh";
  btn.innerText = [
    "Shut Up Bitch",
    "Not happening",
    "My heart says no to this no",
    "Okay That`s It",
    "I`m Gonna Cry",
  ][Math.floor(Math.random() * 3)];
}
