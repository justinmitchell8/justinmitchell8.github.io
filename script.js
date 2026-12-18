// FILE 3 OF 3: script.js = the MOTOR (what happens when someone taps).
// Same recipe as the puddle widget: DATA, then RULES that change it, then DRAW it.

// 1. DATA: one object, one bag of named values.
var puddle = { size: 90, splashes: 0 };

// 2. FIND the parts in index.html by their id names.
var ground = document.getElementById("ground");
var puddleEl = document.getElementById("puddle");
var readout = document.getElementById("readout");

// 3. DRAW: make the screen match the data. Call this after any change.
function draw() {
  puddleEl.style.width = puddle.size + "px";
  puddleEl.style.height = Math.round(puddle.size / 2) + "px";
  readout.textContent = "puddle = { size: " + puddle.size + ", splashes: " + puddle.splashes + " }";
}

// 4. RULE: what a tap does. Change the data first, then redraw.
function splash(event) {
  var box = ground.getBoundingClientRect();
  var ring = document.createElement("div");
  ring.className = "ring";
  ring.style.left = (event.clientX - box.left) + "px";
  ring.style.top = (event.clientY - box.top) + "px";
  ground.appendChild(ring);
  setTimeout(function () { ring.remove(); }, 800);

  puddle.splashes = puddle.splashes + 1;
  puddle.size = Math.min(puddle.size + 6, 240);
  draw();
}

// 5. EVENT: connect the tap to the rule.
ground.addEventListener("click", splash);

// 6. START: draw once when the page loads.
draw();
