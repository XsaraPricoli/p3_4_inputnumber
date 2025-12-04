var ample = document.getElementById('input_number');
var alt = document.getElementById('input_number_alt');
function setup() {
 var c=createCanvas(400, 400);
 c.parent('canvasWrapper');
}

function draw() {
  background(220);
  colorMode(HSL);
  fill(hue.value, 50, 50);
  rect(width/2, height/2, ample.value, alt.value);
}
