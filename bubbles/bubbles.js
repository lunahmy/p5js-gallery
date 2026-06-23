let x;
let y;
let w;
let h;
let radius = 50; 
let xDir = 1; 
let yDir = 1; 
let c;
let speed = 2; 
let bubbles = [];

class Circle {
  constructor(cX, cY, w, h){
    this.x = cX; 
    this.y = cY; 
    //Store initial size to bounce back to  
    this.ogW = w; 
    this.ogH = h; 
    //Dyamic size 
    this.w = 0; 
    this.h = 0; 
    
    //Randomize initial direction  
    this.xDir = random(1, 3); 
    this.yDir = random(1, 3);
    
    //Randomize hue and set opacity of each bubble to 50% 
    this.hsb = random(360);
    this.a = 0.5;
  }
  
  //Draw the bubble 
  display(){
    stroke(0, 0, 100, this.a);
    fill(this.hsb, 100, 100, this.a)
    ellipse(this.x, this.y, this.w, this.h);
    push();
    stroke(0, 0, 100, this.a);
    strokeWeight(3);
    noFill();
    arc(this.x, this.y, this.w * 0.8, this.h * 0.8, 270, 40);
    pop();
}
  
  //Move bubble to bounce within canvas 
  move(){
    this.x += this.xDir * speed; 
    this.y += this.yDir * speed; 
    if (this.x < 0 + this.w/2 || this.x > width - this.w/2){
      //Change direction 
      this.xDir = -this.xDir; 
      
      //Squish 
      this.w = this.ogW * 0.6;
      this.h = this.ogH * 1.4;
      
      //Change color and opacity 
      this.hsb = random(360);
      this.a -= 0.1; 
      fill(this.hsb, 100, 100, this.a);
      stroke(0, 0, 100, this.a);
    }
    if(this.y < 0 + this.h/2 || this.y > height - this.h/2){
      //Change direction
      this.yDir = -this.yDir; 
      
      //Squish 
      this.h = this.ogH * 0.6;
      this.w = this.ogW * 1.4;
      
      //Change color and opacity 
      this.hsb = random(360);
      this.a -= 0.1; 
      fill(this.hsb, 100, 100, this.a);
      stroke(0, 0, 100, this.a);

    }
    
    //Animate the squish back to its original size (ogW, ogH) in the following frames  
    this.w = lerp(this.w, this.ogW, 0.3);
    this.h = lerp(this.h, this.ogH, 0.3);
  }
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  

  x = width/2;
  y = height/2; 
  colorMode(HSB, 360, 100, 100, 1);
  angleMode(DEGREES);
}

function draw() {
  background(197, 70, 90, 0.5);
  stroke(0, 0, 100, 1);
  
  
  //Text styles
  push();
  fill(0, 0, 100, 1);
  textSize(20);
  textAlign(CENTER);
  text("Click R to reset", width/2, height - 50);
  text("Click, hold to grow and release.", width/2, 50);
  pop();
  
  
  
  //Call bubble methods for each circle created 
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].move();
    bubbles[i].display();
  }  
  
  
  //While mouse is pressed, grow the ellipse. Else resets the size of the ellipse when mouseIsPressed returns false.  
  if(mouseIsPressed){
    w += 0.75;
    h += 0.75;
    //Preview bubble style 
    stroke(0, 0, 100, 1);
    fill(0, 0, 100, 0.5);
    ellipse(mouseX, mouseY, w, h);
    //Bubble line styles 
    push();
    stroke(0, 0, 100, 0.7);
    strokeWeight(3);
    noFill();
    arc(mouseX, mouseY, w * 0.8, h * 0.8, 270, 40);
    pop();

  }else{
    w = 50; 
    h = 50;
  }
}

  //When the mouse is clicked (released), spawn a new bubble in the array 
function mouseClicked(){
    bubbles.push(new Circle(mouseX, mouseY, w, h));
}


  //Resets the canvas 
function keyPressed(){
    if (key == "r" || key == "R"){
      print("R pressed");
      reset();
    }
}
function reset(){
  background(197, 70, 90, 1);
  bubbles = [];
  fill(0, 0, 100, 1);
}