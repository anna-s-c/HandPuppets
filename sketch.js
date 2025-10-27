function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(500);
  circle(mouseX, mouseY, 20);
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
} 