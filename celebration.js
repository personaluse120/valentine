const container = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";
  heart.style.fontSize = 12 + Math.random() * 18 + "px";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

// create hearts slowly
setInterval(createHeart, 600);
