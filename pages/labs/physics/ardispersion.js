const prismViewer = document.getElementById("prismViewer");
const toggleBtn = document.getElementById("toggleDispersion");
const toggleRaysBtn = document.getElementById("toggleRays");
const rayCanvas = document.getElementById("rayCanvas");
const ctx = rayCanvas.getContext("2d");
const angleInfo = document.getElementById("angleInfo");

let dispersionOn = false;
let raysOn = true;

const n1 = 1.0; // air
const n2 = 1.5; // glass
let incidentAngle = 30 * Math.PI / 180; // default 30° in radians

// Resize canvas to match viewer
function resizeCanvas() {
  rayCanvas.width = rayCanvas.offsetWidth;
  rayCanvas.height = rayCanvas.offsetHeight;
  drawRays();
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ---------------------------
// Draw Rays + Spectrum
// ---------------------------
function drawRays() {
  ctx.clearRect(0, 0, rayCanvas.width, rayCanvas.height);
  if (!raysOn) return;

  const w = rayCanvas.width;
  const h = rayCanvas.height;

  // Incident beam
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 8;
  ctx.shadowColor = "white";
  ctx.shadowBlur = 15;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, h * 0.5);
  ctx.lineTo(w * 0.4, h * 0.5);
  ctx.stroke();
  ctx.restore();

  if (dispersionOn) {
    // Spectrum colors
    const colors = [
      { color: "red", offset: -0.12 },
      { color: "orange", offset: -0.08 },
      { color: "yellow", offset: -0.04 },
      { color: "green", offset: 0 },
      { color: "blue", offset: 0.05 },
      { color: "indigo", offset: 0.1 },
      { color: "violet", offset: 0.15 }
    ];

    colors.forEach(c => {
      ctx.save();
      const startX = w * 0.4;
      const startY = h * 0.5;
      const endX = w * 0.8;
      const endY = h * (0.5 + c.offset);

      const grad = ctx.createLinearGradient(startX, startY, endX, endY);
      grad.addColorStop(0, c.color);
      grad.addColorStop(1, "transparent");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 6;
      ctx.shadowColor = c.color;
      ctx.shadowBlur = 20;

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.restore();
    });
  } else {
    // Single outgoing white ray
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 8;
    ctx.shadowColor = "white";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.moveTo(w * 0.4, h * 0.5);
    ctx.lineTo(w * 0.8, h * 0.5);
    ctx.stroke();
    ctx.restore();
  }

  // ✅ Show angles
  drawAngles();
}

// ---------------------------
// Draw Angles (Snell's Law)
// ---------------------------
function drawAngles() {
  const sinTheta2 = (n1 / n2) * Math.sin(incidentAngle);
  let refractionAngle = Math.asin(Math.min(1, sinTheta2));

  if (isNaN(refractionAngle)) refractionAngle = 0; // handle total internal reflection

  angleInfo.innerHTML = `
    <b>Angles (degrees):</b><br>
    Incident (θi): ${(incidentAngle * 180 / Math.PI).toFixed(2)}°<br>
    Refraction (θr): ${(refractionAngle * 180 / Math.PI).toFixed(2)}°<br>
    Formula: n₁·sin(θi) = n₂·sin(θr)
  `;
}

// ---------------------------
// Button Toggles
// ---------------------------
toggleBtn.addEventListener("click", () => {
  dispersionOn = !dispersionOn;
  drawRays();
  toggleBtn.innerText = dispersionOn ? "Remove Dispersion" : "Toggle Dispersion";
});

toggleRaysBtn.addEventListener("click", () => {
  raysOn = !raysOn;
  drawRays();
  toggleRaysBtn.innerText = raysOn ? "Hide Rays" : "Show Rays";
});
