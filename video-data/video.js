//This graph plots the mean visible viewing distance in meters (influenced by low clouds, humidity and aerosols) in 2026. The lower the mouseY position/the higher visibility, the less noisy the video input and audio output becomes. Distortion effects are inactive until the canvas is clicked to prevent noise from playing on start. 

let dataArray; 
let x; 
let y; 
let visibility = []; 
let chartX;
let chartY; 
let webcam; 
let sine; 
let intensity = 0; 
let noise; 
let noiseAmp = 0; 
let startSound = false; 
let chartTop;
let chartBottom;
let chartRight;
let chartZero;

function preload(){
  dataArray = loadJSON(
    "https://api.open-meteo.com/v1/forecast?latitude=35.9132&longitude=-79.0558&daily=visibility_mean&timezone=America%2FNew_York&forecast_days=14&wind_speed_unit=mph"); 
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  pixelDensity(1);
  background(220);
  angleMode(DEGREES);
  //Capture video input 
  webcam = createCapture(VIDEO); 
  webcam.hide();
  webcam.size(700, 500); 
  colorMode(RGB, 255, 255, 255, 100);
  
  //Set initial sine and noise amps, freq and type. 
  sine = new p5.SinOsc();
  sine.start();
  sine.amp(0.05);
  sine.freq(261.63);  
  noise = new p5.Noise('pink');
  noise.start(); 
  noise.amp(noiseAmp); 
  
  x = width/2;
  y = height/2; 
  chartY = y + 200;
  chartX = Math.floor(width * 0.08);
  chartTop = Math.floor(height * 0.3);
  chartBottom = Math.floor(height * 0.85);
  chartRight = Math.floor(width * 0.85);
  chartZero = Math.floor(height * 0.75);

  for(let i = 0; i < dataArray.daily.visibility_mean.length; i++ ){
    let miles = round(dataArray.daily.visibility_mean[i]*0.000621371, 1);
    visibility.push(miles);
  }
  console.log(visibility);
  
}

function draw() {
  image(webcam, 0, 0, width, width * webcam.height / webcam.width);
  //Only start effects once canvas is interacted with 
  if(startSound == true){
    if(mouseY < height){
    //Map intensities of effects to mouseY 
    intensity = map(mouseY, 150, chartY, 0, 2);
    postIntensity = map(mouseY, chartY, 150, 5, 15);
    //Make sure noise =/= negative when mouseY is above 150 with constrain 
    noiseAmp = constrain(map(mouseY, 150, chartY, 0, 0.25), 0, 0.5);
    sineAmp = map(mouseY, chartY, 150, 0, 0.05)
    
    filter(BLUR, intensity);
    filter(POSTERIZE, postIntensity);
    noise.amp(noiseAmp);
    sine.amp(sineAmp);
    console.log(visibility);
    }
    else{
    sine.amp(0.05, 0.05);
    noise.amp(0);
    }
  }
  
  updatePixels();
  
  
  //Grid 
  push();
  strokeWeight(1); 
  line(chartX, chartZero, chartX, chartTop);
  line(chartX, chartZero, chartRight, chartZero);
  pop();

  drawLines();

  push();
  strokeWeight(0);
  fill(0, 0, 0); 
  textAlign(LEFT);
  textSize(24); 
  textStyle(BOLD); 
  text("Daily Mean Visibility", 50, 50); 
  textStyle(NORMAL); 
  textSize(14)
  text("Chapel Hill, NC", 50, 75); 
  text("Max: " + max(visibility) +" mi"+ ", Min: " + min(visibility) +" mi", 50, 100); 
  textAlign(CENTER);
  text("Source: Open Meteo", x, chartBottom);
  text("0mi", chartX - 25, chartZero + 10);
  text("14-Day Forecast", chartRight, chartZero + 15);
  textAlign(RIGHT); 
  text("Click to start effects", width - 50, 50); 
  pop();
}

function mousePressed() {
  startSound = true; 
}

function drawLines() {
  push();
  stroke(0,255,0, alpha);
  strokeWeight(3);
  let px = map(0, 0, visibility.length, chartX, chartRight);
  let py = map(visibility[0], 0, max(visibility), chartZero, chartTop);

  for(let i = 1; i < visibility.length; i++){
    let x = map(i, 0, visibility.length, chartX, chartRight);
    let y = map(visibility[i], 0, max(visibility), chartZero, chartTop);
    line(px, py, x, y);
    px = x;
    py = y;
  }
  pop();
}