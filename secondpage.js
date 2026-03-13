const puzzle = document.getElementById("puzzle");
const message = document.getElementById("message");

let first = null;

// correct positions
const correctPositions = [
  "0px 0px",
  "-100px 0px",
  "-200px 0px",
  "0px -100px",
  "-100px -100px",
  "-200px -100px",
  "0px -200px",
  "-100px -200px",
  "-200px -200px"
];

// shuffle positions
let shuffled = [...correctPositions].sort(() => Math.random() - 0.5);

// create pieces
shuffled.forEach((pos) => {
  let piece = document.createElement("div");
  piece.classList.add("piece");
  piece.style.backgroundPosition = pos;

  piece.addEventListener("click", function () {
    if (first == null) {
      first = this;
      this.style.border = "3px solid red";
    } else {
      let temp = this.style.backgroundPosition;
      this.style.backgroundPosition = first.style.backgroundPosition;
      first.style.backgroundPosition = temp;

      first.style.border = "none";
      first = null;

      checkPuzzle();
    }
  });

  puzzle.appendChild(piece);
});

// ---------------------------
// Typing effect removed
// ---------------------------
// const title = document.querySelector('.main-title');
// const text = "Solve this Puzzle ❤️";
// let i = 0;

// function typeTitle() {
//   if (i < text.length) {
//     title.textContent += text.charAt(i);
//     i++;
//     setTimeout(typeTitle, 150); // speed of typing
//   }
// }

// typeTitle();

// Create falling stars (optional, you can remove if not needed)
const numStars = 50; // number of stars
for (let j = 0; j < numStars; j++) {
  const star = document.createElement('div');
  star.classList.add('star');

  // Random starting position
  star.style.top = Math.random() * 300 + 'px';
  star.style.left = Math.random() * 500 + 'px';

  // Random size
  const size = Math.random() * 3 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';

  // Random duration
  star.style.animationDuration = (Math.random() * 4 + 4) + 's';

  // Random delay
  star.style.animationDelay = (Math.random() * 5) + 's';

  document.body.appendChild(star);
}

// CONFETTI
function celebrateConfetti() {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
}

// CHECK PUZZLE
function checkPuzzle() {
  let pieces = document.querySelectorAll(".piece");
  let solved = true;

  pieces.forEach((piece, index) => {
    if (piece.style.backgroundPosition !== correctPositions[index]) {
      solved = false;
    }
  });

  if (solved) {
    message.innerHTML = "HAPPY BIRTHDAY MADAMMM ❤️ ❤️!!!";

    // Cake animation pop
    const cake = document.getElementById("cake");
    cake.style.transform = "scale(1.2) rotate(10deg)";
    cake.style.filter = "drop-shadow(0 0 20px yellow)";

    celebrateConfetti();

    // go to next page after 3 seconds
    setTimeout(function () {
      window.location.href = "thirdpage.html";
    }, 2000);
  }
}