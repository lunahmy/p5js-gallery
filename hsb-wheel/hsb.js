
var ellipseX;
var x; 
var ellipseY;
var y;
var radius = 150;

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  x= width/2;
  y= height/2;
  ellipseX = width/2;
  ellipseY = height/2;
  angleMode(DEGREES);
  ellipseMode(CENTER);
}

function draw() {
  background(0);
  colorMode(HSB);  
  
  
  //By default, atan2 calculates from the origin (0, 0). Translate() shifts the origin to the center, and mouseX-x and mouseY-y calculates the mouse position relative to the origin coordinates. Dist() calculates the distance from the coordinate of the first two values and the last two; dc representst the distance of the mouse from the origin. 
  push();
  translate(x, y);
  var hue = atan2(mouseX - x, mouseY - y);
  //Translate only shifts origin (x,y), not input; I didn't realize that the order of atan2 parameters were (y, x), but it worked out. Flipping it to (y, x) rotated the color wheel to the left 90deg. 
  let dc = dist(mouseX, mouseY, x, y);
  stroke(255);
  line(0, 0, ellipseX - x, ellipseY - y);
  pop();
  
  
  
  //By default, atan2 values range from 180 to -180. Map() remaps -180 to 180 to 0 to 360, the range of hue values in HSB. The brightness and saturation values are mapped from 0 to 350 to 0 to 100.  
  var bri = map(dc, 0, 350, 0, 100);
  var sat = map(dc, 0, 350, 0, 100);
  var hueRange = map(hue, 180, -180, 0, 360);
  print(hue);
  
  //Interaction: The hue value of the ellipse shifts depending on the angle of the mouse relative to the center of the canvas. The saturation and brightness shift depending on the distance of the mouse from the center of the canvas. 
  if(mouseIsPressed == true){
    ellipseX = mouseX;
    ellipseY = mouseY;
    fill(hueRange, sat, bri);
   }
  ellipse(ellipseX, ellipseY, radius);
  
  
  //Interaction: Pressing r or R resets the fill color and the x and y positions of the ellipse. 
  if(keyIsPressed){
    if((key == 'r') || (key == 'R')){
      ellipseX = width/2;
      ellipseY = height/2;
      fill(255);
    }
  }
  
  var h = round(hueRange);
  var s = round(sat);
  var b = round(bri);
  push(); //To keep the ellipse color from turning white
  fill(255);
  textSize(24);
  text('HSB(' + h + ', ' + s + ', ' + b + ') ', 20, 40);
  pop();
  
}

//mouseX for r value: https://editor.p5js.org/sherrymi/sketches/y_UuDzwPsA 
//atan2 documentaion: https://p5js.org/reference/p5/atan2/ 