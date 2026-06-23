var x;
var y;
var speed = 5; 
var radius = 240; 
var sVal = 0.5; 
var step = 0.001;
var numHearts = 10;
var spacing = 0.5; 
var R = 221; 
var direction = 1;

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  x = width/2;
  y = height/2; 
  ellipseMode(CENTER);
  angleMode(DEGREES);
  colorMode(RGB, 255, 255, 255, 1);
}

function draw() {
  background(232, 172, 207, 0.5);
  //Calls the growHeart function 
  growHeart(x, y); 
}

function growHeart(xH, yH){
  
  //Calls the drawHeart function in a for-loop to draw 10 hearts, and each scale is smaller than the previous. Same with the R value of fill color. Both values increase incrementally.
  for (let i = 0; i < numHearts; i++) {
    let scaleEach = sVal - i * spacing; 
    let rEach = R - i * 20;
    //If scale is positive, scale up. The condition keeps the heart from mirroring X 
    if(scaleEach > 0){     
      drawHeart(xH, yH, scaleEach, rEach);
    }
    
    //If scale becomes too large (=3), decrease scale incrementally for all hearts. This kind of works for an inifinite loop, but not sure if sustainable. My intention was to create a condition in which the scale of each heart bounces back once it reaches s=3 until s=0, then regrows. 
    if(sVal > 5){
      sVal -= i * spacing; 
    }
  }

  //The scale of each heart increases at the same time.  
  sVal += step * speed;

}


function drawHeart(xH, yH, s, rValue){
  //Draws the actual hearts. Origin is translated to the center of canvas, and is scaled by s or scaleEach. The R value of the fill color is dyamic using rValue or rEach. 
  push();
  translate(xH, yH + 50);
  scale(s);
  noStroke();
  fill(rValue, 75, 111);
  ellipse(- 101,-135 , radius); 
  ellipse( 101, -135, radius); 
  triangle(0, 135,  -199,  -65,  +199,  -65); 
  triangle(0, -15,  -200,  -115,  +200,  -115);  
  pop();
}