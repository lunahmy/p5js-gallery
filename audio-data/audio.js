//This graph plots the daily mean temperatures and apparent or "feels-like" temperatures. With audio input or noise, the opacity of the green line reveals the percepted daily temperatures. 

let dataArray; 
let x; 
let y; 
let temps = []; 
let temps2 = []; 
let chartX;
let chartY; 
// let chartTop = 150; 
// let chartBottom = 550; 
let chartZero; 
// let chartRight = 600; 
let chartTop;
let chartBottom;
let chartRight; 
let mic; 
let amp; 
let alpha; 
let warmCol; 
let coldCol;

function preload(){
  dataArray = loadJSON(
    "https://api.open-meteo.com/v1/forecast?latitude=35.9132&longitude=-79.0558&daily=temperature_2m_mean,apparent_temperature_mean&forecast_days=14&temperature_unit=fahrenheit"); 
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  angleMode(DEGREES);
  mic = new p5.AudioIn();
  mic.start();
  
  colorMode(RGB, 255, 100, 100, 100);

  x = width/2;
  y = height/2; 
  chartTop = Math.floor(height * 0.2);
  chartBottom = Math.floor(height * 0.85);
  chartRight = Math.floor(width * 0.85);
  chartX = Math.floor(width * 0.08);
  chartY = y;
  // chartX = 50; 
  chartZero = height/2;
  warmCol = color(255, 165, 0); 
  coldCol = color(0, 0, 255); 

  for(let i = 0; i < dataArray.daily.temperature_2m_mean.length; i++ ){
    temps.push(dataArray.daily.temperature_2m_mean[i]); 
  }
  for(let i = 0; i < dataArray.daily.apparent_temperature_mean.length; i++ ){
    temps2.push(dataArray.daily.apparent_temperature_mean[i]);
  }

  
}

function draw() {
  background(220);
  
  //Grid 
  push();
  strokeWeight(1); 
  line(chartX, chartBottom, chartX, chartTop);
  line(chartX, chartZero, chartRight, chartZero);
  pop();

  //Get mic input and map to alpha channel 
  micLevel = mic.getLevel();
  alpha = map(micLevel, 0, 0.1, 0, 100); 
  console.log(alpha); 

  drawLines();
  drawEllipses(); 

  //TEXT TITLES
  push();
  strokeWeight(0);
  fill(0, 0, 0); 
  textAlign(CENTER);
  textSize(24); 
  textStyle(BOLD); 
  text("Temperature vs Apparent Temperature", x, 75); 
  textStyle(NORMAL); 
  textSize(14)
  text("Chapel Hill, NC", x, 100); 
  text("Max: " + max(temps) + "°F" + ", Min: " + min(temps) + "°F", x, 125); 
  text("Source: Open Meteo", x, chartBottom);
  text("32°F", chartX - 25, chartZero + 10);
  text("14-Day Forecast", chartRight, chartZero + 30);
  pop();
}

function drawEllipses(){
  fill(255);
  strokeWeight(2); 
  //For each value in both temperature arrays, map x position to chartX spaced by index and y position to chartY with actual temp values 
  push();
  for(let i = 0; i < temps.length; i++){
    let ex = map(i, 0, temps.length, chartX, chartRight);
    let ey = map(temps[i], 32, max(temps), chartBottom, chartTop);
    let tNorm = map(temps[i], min(temps), max(temps), 0, 1);
    let c = lerpColor(coldCol, warmCol, tNorm);
    fill(c);
    rect(ex-3, ey-3, 6, 6);
  } 
  pop();
  push();
  for(let i = 0; i < temps2.length; i++){
    let ex = map(i, 0, temps2.length, chartX, chartRight);
    let ey = map(temps2[i], 32, max(temps2), chartBottom, chartTop);
    let tNorm = map(temps2[i], min(temps2), max(temps2), 0, 1);
    let c = lerpColor(coldCol, warmCol, tNorm);
    fill(c);
    ellipse(ex, ey, 7);
  } 
  pop();
}

function drawLines() {
  //For apparent/percieved temperature, map x position of line to 0, y position to the first value in the array then loop through each value to draw connecting lines   
  push();
  stroke(0,255,0, alpha);
  strokeWeight(3);
  //Set start point (0, y0) 
  let px = map(0, 0, temps2.length, chartX, chartRight);
  let py = map(temps2[0], 32, max(temps2), chartBottom, chartTop);

  for(let i = 1; i < temps2.length; i++){
    //Set end points to next data point 
    let x = map(i, 0, temps2.length, chartX, chartRight);
    let y = map(temps2[i], 32, max(temps2), chartBottom, chartTop);
    line(px, py, x, y);
    //Set start point of next line to the end of previous 
    px = x;
    py = y;
  }
  pop();
}