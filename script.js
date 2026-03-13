function nextPage(){
  window.location.href="secondpage.html";
}

// Create a container for confetti
const confettiContainer = document.createElement('div');
confettiContainer.classList.add('confetti-container');
document.body.appendChild(confettiContainer);

const colors = ["#ff4d6d","#ffd166","#06d6a0","#4cc9f0","#ff9a9e","#fbc2eb"];

// Generate 40 confetti pieces
for(let i=0; i<40; i++){
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");
  
  // Random color
  confetti.style.background = colors[Math.floor(Math.random()*colors.length)];
  
  // Random X position
  confetti.style.left = Math.random()*100 + "%";
  
  // Random size
  confetti.style.width = 8 + Math.random()*6 + "px";
  confetti.style.height = 10 + Math.random()*6 + "px";
  
  // Random animation duration and delay
  confetti.style.animationDuration = 4 + Math.random()*3 + "s";
  confetti.style.animationDelay = Math.random()*5 + "s";
  
  confettiContainer.appendChild(confetti);
}