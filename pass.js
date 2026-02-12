const correctPassword = "BEECH";

const input = document.getElementById("secret");
const button = document.getElementById("unlockBtn");
const locked = document.getElementById("locked");
const unlocked = document.getElementById("unlocked");
const error = document.getElementById("error");

function checkPassword() {
  const value = input.value.trim().toUpperCase();

  if (value === correctPassword) {
    locked.style.display = "none";
    unlocked.classList.remove("hidden");
  } else {
    error.textContent = "That’s not it. Try the name you use only with me.";
  }
}

button.addEventListener("click", checkPassword);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    checkPassword();
  }
});
