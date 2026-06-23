

let rain = [];
let x; 
let y; 
let rainDrop; 
let puddle;
let puddleColor; 
let rectY; 
let hit = false; 

//Puddles object with draw and grow methods 
class Puddles{
  constructor(x, y, w, h){
    this.h = 10; 
    this.w = width; 
    this.x = 0;
    this.y = rectY - this.h; 
    this.c = random(100, 255); 
  }
  draw(){
    fill(40, 75, this.c);
    rect(this.x, this.y, this.w, this.h);
  }
  //When called, increase height of puddle by 1 and move the y-position up by the height
  grow(){
    this.h += 1; 
    this.y = rectY - this.h; 
  }
}

//Drop object with draw, splat and move methods 
class Drop {
  constructor(x, y){
    //Randomized x-position at set height 
    this.x = random(0, width); 
    this.y = y; 
    
    //Randomized size, color, step and speed 
    this.w = random(10, 60); 
    this.h = this.w; 
    this.c = random(100, 255); 
    this.step = random(1, 3);
    this.speed = random(1, 2);
    
    //Boolean for hitting the puddle -- without this, the puddle grow() is called every frame that each droplet exists. Splicing the droplet out of the array did not allow the splat animation to play all the way through (instantly disapeears on splice) 
    this.hit = false; 
  }
  draw(){
    fill(40, 75, this.c); 
    ellipse(this.x, this.y, this.w, this.h);
  }
  
  //Lerps original size with squashed dimensions
  splat(){
    this.w = lerp(this.w, this.w * 3, 0.5); 
    this.h = lerp(this.h, this.h/2, 0.5);
  }
  
  //While the droplet has hit = false, increase y position. when y position of droplet = the y position of the puddle, call drop splat and puddle grow and set hit to true to make grow() run once and stop 
  move(){
    if(!this.hit){
      this.y += this.step * this.speed; 
      // this.stretch();
      if(this.y >= puddle.y){
        this.splat();
        puddle.grow();
        this.hit = true; 
      }
    }
    
    //Allow splat animation to keep playing. Without this, the droplets stick to the puddle 
    if(this.hit){
    this.splat();
  }

  }
}

function setup(){
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  background(220); 
  x = width/2;
  y = 0; 
  rectY = height - 50; 
  puddle = new Puddles(x, y);
  rainDrop = new Drop(x, y);

}

function draw(){
  background(220); 
  
  //Create drop objects while pressed and call methods for each 
  if (mouseIsPressed) {
    rain.push(new Drop(x, y));
  }
  for (let i = 0; i < rain.length; i++) {
    rain[i].draw();
    rain[i].move();
  }

  //Ground styles  
  fill(112, 86, 61); 
  rect(0, rectY, width, 50);
  noStroke();
  
  //Call draw puddle method  
  puddle.draw();
  
  
  //Instructions text 
  push();
  fill(255, 255, 255);
  textSize(20);
  textAlign(CENTER);
  text("Click R to reset", width/2, height - 25);
  pop();
}


//Resets canvas 
function keyPressed(){
    if (key == "r" || key == "R"){
      print("R pressed");
      reset();
    }
}
function reset(){
  background(197, 70, 90, 1);
  rain = [];
  fill(112, 86, 61); 
  rect(0, rectY, width, 50);
  noStroke();
  puddle.h = 10; 
  puddle.y = rectY - 10; 
}
