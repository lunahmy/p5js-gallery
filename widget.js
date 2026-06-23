const SKETCHES = [
  { name: "Moiré", file: "moire/index.html", ratio: 1/1, instructions:"Hover over the canvas to see different gradients. Click to switch color modes.", description: "This sketch creates a moiré pattern by drawing concentric circles with varying saturation and brightness. The hue and brightness of the circles are mapped to the mouse's x and y position, respectively. By commenting out noStroke() and setting step to 2, the circles overlap in a way that creates an interference pattern known as a moiré pattern.", code: ` for (let i = r; i > 0; i -= step) {
    s = map(i, 0, r, 5, 100);
    fill(h, s, b);
    ellipse(0, 0, i);
  }`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/94izLe200" },
  { name: "Bubbles", file: "bubbles/index.html", ratio: 1/1, instructions: "Click to create bubbles. Click and hold to create larger bubbles. Press 'c' to clear the canvas.", description: "This sketch allows users to create colorful bubbles on the canvas by clicking and holding the mouse. The size of the bubbles is determined by how long the mouse is held, and the color is randomly generated as the bubbles bounce around. Users can clear the canvas by pressing the 'c' key.", code: `move(){
  if (this.x < 0 + this.w/2 || this.x > width - this.w/2){
    this.w = this.ogW * 0.6;
    this.h = this.ogH * 1.4;
  }
  this.w = lerp(this.w, this.ogW, 0.3);
  this.h = lerp(this.h, this.ogH, 0.3);
}`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/HhSx1aUMh"  },
  { name: "Bubbles 2", file: "bubbles2/index.html", ratio: 1/1, instructions: "Press B to create bubbles.", description: "This sketch generates pink bubbles on the canvas when the user presses the 'B' key. Each bubble is created at a random position with a random size and color. The bubbles slowly rise upwards and fade out over time, creating a dynamic and visually appealing effect.", code: `class Bubble{
  move(){
    this.y -= this.step * this.speed; 
    this.a = lerp(this.a, 0, 0.01); 
    this.x += sin(this.angle) * 1.5; 
  }`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/3i11d5Mm9"  },
  { name: "Data", file: "video-data/index.html", ratio: 7/5, instructions: "Click on the canvas to begin video capture and audio output. Click around the canvas to see visualziation of data.", description: "This sketch captures video input from the user's webcam and uses real-time data through an API. The sketch visualizes the weather visibility data upon mouse interaction by distorting the webcam feed and audio output based on the data.", code: `if(mouseY < height){
  intensity = map(mouseY, 150, chartY, 0, 2);
  postIntensity = map(mouseY, chartY, 150, 5, 15);
  noiseAmp = constrain(map(mouseY, 150, chartY, 0, 0.25), 0, 0.5);
  sineAmp = map(mouseY, chartY, 150, 0, 0.05);
}`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/1Q_7EiVdj"},
  { name: "Data 2", file: "audio-data/index.html", ratio: 1/1, instructions: "Click on the canvas to begin audio capture.", description: "This sketch captures audio input from the user's microphone and visualizes it on the canvas as a green line that connects data points. The data is updated in real-time with an API.", code: `mic = new p5.AudioIn();
mic.start();
micLevel = mic.getLevel();
alpha = map(micLevel, 0, 0.1, 0, 100); 
stroke(0,255,0, alpha);
line(px, py, x, y);`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/iwe9AmwNy"  },
  { name: "Audio Capture", file: "audio-cap/index.html", ratio: 1/1, instructions: "Click on the canvas to begin audio capture.", description: "This sketch captures audio input from the user's microphone and visualizes it on the canvas. When the user clicks on the canvas, the sketch starts capturing audio and displays a waveform representation of the sound. The visualization updates in real-time as the audio is captured, allowing users to see the amplitude and frequency of their audio input.", code: `fft = new p5.FFT();
fft.setInput(mic);
fft.analyze();  
midEnergy = fft.getEnergy("mid");
highMidEnergy = fft.getEnergy("highMid");
lowMidEnergy = fft.getEnergy("lowMid");
entroid = fft.getCentroid();
waveform = fft.waveform();`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/LQVnRllPI" },
  { name: "Flood", file: "flood/index.html", ratio: 1/1, instructions: "Click to on the canvas to make it rain. Click 'R' to reset.", description: "This sketch creates ellipses on the canvas when the user clicks, that continuously fall until they reach the puddle." , code: `splat(){
  this.w = lerp(this.w, this.w * 3, 0.5); 
  this.h = lerp(this.h, this.h/2, 0.5);
}
move(){
  if(!this.hit){
    this.y += this.step * this.speed; 
    if(this.y >= puddle.y){
      this.splat();
      puddle.grow();
      this.hit = true; 
    }
  }
}`, mobile: false },
  { name: "HSB Wheel", file: "hsb-wheel/index.html", ratio: 1/1, instructions: "Click and drag on the canvas to see different colors.", description: "This sketch displays a hidden HSB color wheel with text indicating color values.", code: `colorMode(HSB);  
  translate(x, y);
  var hue = atan2(mouseX - x, mouseY - y);
  let dc = dist(mouseX, mouseY, x, y);
  stroke(255);
  line(0, 0, ellipseX - x, ellipseY - y);
  var bri = map(dc, 0, 350, 0, 100);
  var sat = map(dc, 0, 350, 0, 100);
  var hueRange = map(hue, 180, -180, 0, 360);
}`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/hWjYgIzwy" },
  { name: "Glitch Ball", file: "glitch-ball/index.html", ratio: 1/1, instructions: "Click and drag on the canvas to see the glitch ball.", description: "This sketch creates a 'glitch ball' effect by drawing a circle that is distorted based on the mouse's position. The circle's vertices are randomly displaced to create a glitchy appearance, and the color changes based on the mouse's x and y coordinates.", code: `if(mouseIsPressed){
  let s = dist(mouseX, mouseY, pmouseX, pmouseY);
  let mapH = map(s, 0, 90, 0, 360);
  let mapB = map(s, 0, 90, 0, 100);
  fill(mapH, 100, mapB);
  ellipse(mouseX, mouseY, radius += s * 0.025);
}`, mobile: false, link: "https://editor.p5js.org/lunahm/sketches/eAzWGro-c" },
  { name: "Valentines", file: "valentines/index.html", ratio: 1/1, instructions: "Watch the heart shape grow infinitely.", description: "This sketch creates a heart shape that grows endlessly on the canvas with varying pink shades.", code: `for (let i = 0; i < numHearts; i++) {
  let scaleEach = sVal - i * spacing; 
  let rEach = R - i * 20;
  if(scaleEach > 0){     
  drawHeart(xH, yH, scaleEach, rEach);
}    
`, mobile: true, link: "https://editor.p5js.org/lunahm/sketches/RhWqKwWN8" }
];
window.addEventListener('DOMContentLoaded', () => {

const select = document.getElementById('p5js-sketch-select');
const container = document.getElementById('p5js-sketch-container');
const title = document.getElementById('p5js-sketch-title');
const instructions = document.getElementById('p5js-sketch-instructions');
const description = document.getElementById('p5js-sketch-description');
const snippet = document.getElementById('p5js-sketch-snippet');
const linkout = document.getElementById('p5js-sketch-link');
const codeContainer = document.querySelector('.codeScroll');
const codePre = document.querySelector('.codeScroll pre');
  
if (!select || !container || !title || !instructions || !description || !linkout) {
    console.error('Required DOM element is missing.');
    return;
  }


select.innerHTML = '';

const isMobile = window.matchMedia("(max-width: 750px)").matches;
const availableSketches = isMobile
  ? SKETCHES.filter(sketch => sketch.mobile)
  : SKETCHES;

availableSketches.forEach((s, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = s.name;
  select.appendChild(opt);
});

function scaleCodeBlock() {
  if (!codeContainer || !codePre) return;

  codePre.style.transform = '';
  codeContainer.style.height = '';

  if (!window.matchMedia('(max-width: 750px)').matches) return;

  const availableWidth = codeContainer.clientWidth;
  const actualWidth = codePre.scrollWidth;
  const scale = Math.min(1, availableWidth / actualWidth);

  codePre.style.transform = `scale(${scale})`;
  codeContainer.style.height = `${codePre.offsetHeight * scale}px`;
}

function loadSketch(index) {
  const sketch = availableSketches[index];
  // metadata
  title.textContent = sketch.name || '';
  instructions.innerHTML = sketch.instructions || ''; // use innerHTML only for safe content
  description.textContent = sketch.description || '';
  if (snippet) {
    snippet.textContent = sketch.code || '';
  }
  linkout.href = sketch.link || '';
  // linkout.textContent = 'View in p5.js Editor';  requestAnimationFrame(scaleCodeBlock);

  //load iframe
  container.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.src = sketch.file;
  iframe.style.width = "100%";
  const availableWidth = container.clientWidth;
  const availableHeight = container.clientHeight;
  const iframeHeight = Math.min(availableWidth / sketch.ratio, availableHeight);

  iframe.style.height = `${iframeHeight}px`;
  iframe.style.border = "none";
  container.appendChild(iframe);
}

// Lightbox functionality
const lightboxButton = document.querySelector('.snippet-lightbox-button');
const lightboxContainer = document.querySelector('.snippet-lightbox-container');

if (lightboxButton && lightboxContainer) {
  lightboxButton.addEventListener('click', () => {
    lightboxContainer.classList.add('active');
  });

  lightboxContainer.addEventListener('click', (e) => {
    if (e.target === lightboxContainer) {
      lightboxContainer.classList.remove('active');
    }
  });

  // Add close button if needed
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.style.cssText = 'position: absolute; top: 1rem; right: 1rem; background: none; border: none; color: white; font-size: 1rem; cursor: pointer; z-index: 1000;';
  // place the close button inside the blue lightbox content so it appears within the box
  const lbContent = lightboxContainer.querySelector('.codeScroll');
  if (lbContent) {
    lbContent.appendChild(closeBtn);
  } else {
    lightboxContainer.appendChild(closeBtn);
  }
  closeBtn.addEventListener('click', () => {
    lightboxContainer.classList.remove('active');
  });
}

select.addEventListener('change', e => {
  loadSketch(Number(e.target.value));
});

window.addEventListener('resize', scaleCodeBlock);

  select.selectedIndex = 0;
  loadSketch(0);
});
