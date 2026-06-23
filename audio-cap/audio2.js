//Using p5.FFT (Fast Fourier Transform) to analyze mic input. Low mid, mid, and high mid frequencies are mapped to the fill of the ellipse, and the centroid of the input is mapped to the alpha. waveform() used to visualize amplitudes. 
let mic; 
let x; 
let y; 
let eX; 
let eY; 
let angle; 
let radius; 
let vol; 
let fft; 
let midEnergy; 
let highMidEnergy; 
let lowMidEnergy; 
let centroid; 
let waveform; 

function setup() {
  angleMode(DEGREES); 
  colorMode(RGB, 255, 100, 100, 100);
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('sketch-container');  
  x = width/2;
  y = height/2; 
  mic = new p5.AudioIn();
  mic.start();
  fft = new p5.FFT();
  fft.setInput(mic); 
  console.log(fft);
}

function draw() {
  background(0);
  //.analyze() returns array of amplitudes for each frequency; have to intialize before calling getEenergy and getCentroid 
  fft.analyze();  
  //.energy() returns the volume of specified frequency or range as 0-255 
  midEnergy = fft.getEnergy("mid");
  highMidEnergy = fft.getEnergy("highMid");
  lowMidEnergy = fft.getEnergy("lowMid");
  //.centroid() returns the weighted mean of all frequencies, perceived 'brightness' or timbre of a sound
  centroid = fft.getCentroid(); 
  console.log("mid freq " + midEnergy); 
  console.log("high mid freq " + highMidEnergy); 
  console.log("low mid freq " + lowMidEnergy); 
  console.log("centroid " + centroid + "Hz"); 
  
  //Snippet from reference
  // let waveform = fft.waveform();
  // noFill();
  // beginShape();
  // stroke(255);
  // for (let i = 0; i < waveform.length; i++){
  //   let x = map(i, 0, waveform.length, 0, width);
  //   let y = map(waveform[i], -1, 1, 0, height);
  //   vertex(x,y);
  // }
  // endShape();
  
  //.waveform() returns array of amplitude values for each sample in a buffer (frame?)
  waveform = fft.waveform();
  push();
  translate(x, y);
  beginShape();
  for(let i = 0; i < waveform.length; i++){
    //Each waveform sample mapped to an angle 
    angle = map(i, 0, waveform.length, 0, 360); 
    //Each waveform sample mapped to radius of ellipse so higher amp = greater radius
    radius = map(waveform[i], -1, 1, 0, width/2);
    eX = radius * cos(angle);
    eY = radius * sin(angle);
    stroke(255); 
    strokeWeight(2);
    //Use volume of frequency ranges as RGB channels, centroid as alpha  
    fill(lowMidEnergy, midEnergy, highMidEnergy, centroid);
    //A dynamic point is added at the x and y on the curve vertex shape each loop  
    curveVertex(eX, eY);
  }
  endShape();
  pop();
  //Waveform circle example: https://editor.p5js.org/luisa/sketches/9Gqsaazs2 
}