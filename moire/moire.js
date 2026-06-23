//Hover over canvas for different gradients. Click to switch color modes.
let x; 
let y; 
let r = 1000; 
let h;
let s; 
let b; 
let hsb = true; 
let step = 2; 

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  background(0, 100, 100);
  // noStroke();
  //^^commenting this out and step=2 created a moiré pattern
  ellipseMode(RADIUS);
  x = width/2;
  y = height/2; 
  noLoop();
  frameRate(15);
}


function draw() {
  //Map hue and brightness of ellipses to mouseX and mouseY 
  h = map(mouseX, 0, width, 0, 360); 
  let h2 = random(0, 360); 
  b = map(mouseY, 0, height, 0, 100);
    push();
    //Draw ellipses from the outside-in by starting the index at the max radius and decreasing to 0, with mouse position as the origin 
    translate(mouseX, mouseY);
    for(let i = r; i > 0; i -= step){
      //Map saturation to radius of ellipses 
      s = map(i, 0, r, 5, 100);
      fill(h, s, b);
      ellipse(0, 0, i);
    }
    pop();
    lastX = mouseX; 
    lastY = mouseY;
    //Toggle HSB and RGB mode 

  if (hsb){
    colorMode(HSB, 360, 100, 100); 
  }else{
    colorMode(RGB, 360, 100, 100); 
  }
  push();
  fill(255);
  text("Hover and click");
  pop();
}

function mouseClicked() {
  hsb = !hsb; 
}
  //Example of a rainbow radial gradient: https://editor.p5js.org/p5/sketches/Color:_Radial_Gradient

  function mouseMoved() {
  redraw();
}

function mouseDragged() {
  redraw();
}