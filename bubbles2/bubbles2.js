let bubbles = [];
let bubble; 
let x; 
let y; 
let r; 
let step;
let speed;
let angle; 

//Bubble object with display and move methods 
class Bubble{
  constructor(x, y){
    this.x = random(50, width - 50);
    this.y = random(height/2, height); 
    this.r = random(50, 80); 
    this.offset = random(1, 5);
    this.speed = random(1, 3);
    this.step = random(1, 3);
    this.a = 0.5;
    this.angle = frameCount % 360;

  }
//Draws the bubbles
  display(){
    fill(250, 157, 233, this.a);
    stroke(255, 255, 255, this.a);
    ellipse(this.x, this.y, this.r);
    push();
    stroke(255, 255, 255, this.a);
    strokeWeight(3);
    noFill();
    arc(this.x, this.y, this.r * 0.8, this.r * 0.8, 270, 40);
    pop();

  }
//Make bubble float, more transparent, and give movement with sin 
  move(){
    this.y -= this.step * this.speed; 
    this.a = lerp(this.a, 0, 0.01); 
    this.x += sin(this.angle) * 1.5; 
  }
  
}


function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  x = width/2;
  y = height/2; 
  r = random(50, 80);
  colorMode(RGB, 255, 255, 255, 1);
  angleMode(DEGREES);
}

function draw() {
  fill(197, 70, 90, 1);
  background(171, 219, 151);
  
//call methods for each object 
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].display();
    bubbles[i].move();
  }  
  push();
  
//text styles 
  fill(0, 0, 0, 1);
  textSize(20);
  textAlign(CENTER);
  text("Bubbles: " + bubbles.length, width/2, height - 50);
  text("Press B", width/2, 50);
  pop();
  
//create object when B is pressed 
  if(keyIsPressed){
    if(key == 'b' || key == 'B'){
    bubbles.push(new Bubble(mouseX, mouseY)); 
  }
  }
}