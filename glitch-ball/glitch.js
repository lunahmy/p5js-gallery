var x; 
var y;
var radius = 100;
var r; 
var offset = 5; 


function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  background(0);  
  noStroke();
  x = width/2;
  y = height/2; 
  angleMode(DEGREES);
  ellipseMode(CENTER); 
  colorMode(HSB, 360, 100, 100, 1);
}

function draw() {
  
    //Trail effect with transparent background 
    background(0, 0, 0, 0.25);
    push();
    fill(255);
    textAlign(CENTER);
    text('Click and drag', x, 100);
    pop();
    //Dist() calculates the speed of the mouse while it is pressed. The two map()s remap the speed from (0-90) to (0-360) and (0-100) for the hue and brightness values of the ellipse's HSB fill color. 
   if(mouseIsPressed){
    let s = dist(mouseX, mouseY, pmouseX, pmouseY);
    let mapH = map(s, 0, 90, 0, 360);
    let mapB = map(s, 0, 90, 0, 100);
    // print(s);
    fill(mapH, 100, mapB);
    ellipse(mouseX, mouseY, radius += s * 0.025);
  }
  
  //The ellipse is not visible unless clicked and moved around (B value), and more hues are only visible with higher speed. The speed also increases/decreases the radius of the ellipse.
  
  //Switch the direction of grow/shrink 
  if(keyIsPressed){
    background(0, 0, 0, 0.25);
    radius = -radius; 
    
  }
    print(radius); 

}


