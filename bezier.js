const canvas = document.getElementById("bezierCanvas");
const ctx = canvas.getContext("2d");

// Kontrol noktaları
let controlPoints = [
  { x: 100, y: 500 },
  { x: 300, y: 100 },
  { x: 500, y: 100 },
  { x: 700, y: 500 }
];

let draggingPoint = null; // Sürükleme için seçilen nokta

// Animasyon parametreleri
let t = 0;
let animating = false;
let totalDistance = 0;
let previousPoint = null;

// Kuvvetler
let windSpeed = 0;
let windDirection = 0;
let gravity = 0;
let friction = 0.05;

// Kontroller
const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const distanceDisplay = document.getElementById("distance");
const windSpeedInput = document.getElementById("windSpeed");
const windSpeedDisplay = document.getElementById("windSpeedDisplay");
const windDirectionInput = document.getElementById("windDirection");
const windDirectionDisplay = document.getElementById("windDirectionDisplay");
const gravityInput = document.getElementById("gravity");
const gravityDisplay = document.getElementById("gravityDisplay");
const frictionInput = document.getElementById("friction");
const frictionDisplay = document.getElementById("frictionValue");
const resetForcesButton = document.getElementById("resetForces");

// Bézier eğrisini hesaplama
function cubicBezier(t, p0, p1, p2, p3) {
  const u = 1 - t;
  return {
    x: Math.pow(u, 3) * p0.x +
       3 * Math.pow(u, 2) * t * p1.x +
       3 * u * Math.pow(t, 2) * p2.x +
       Math.pow(t, 3) * p3.x,
    y: Math.pow(u, 3) * p0.y +
       3 * Math.pow(u, 2) * t * p1.y +
       3 * u * Math.pow(t, 2) * p2.y +
       Math.pow(t, 3) * p3.y
  };
}

// Mesafe hesaplama
function calculateDistance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

// Kuvvetler gösterimlerini çizme
function drawForces() {
  // Rüzgar
  ctx.strokeStyle = "red";
  const windEndX = 50 + windSpeed * 20 * Math.cos((Math.PI / 180) * windDirection);
  const windEndY = 50 + windSpeed * 20 * Math.sin((Math.PI / 180) * windDirection);
  ctx.beginPath();
  ctx.moveTo(50, 50);
  ctx.lineTo(windEndX, windEndY);
  ctx.stroke();

  // Yerçekimi
  ctx.strokeStyle = "blue";
  ctx.beginPath();
  ctx.moveTo(50, 50);
  ctx.lineTo(50, 50 + gravity * 20);
  ctx.stroke();
}

// Bézier eğrisini ve animasyonu çizme
function drawBezier() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Kontrol noktaları
  ctx.fillStyle = "red";
  controlPoints.forEach(point => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Kontrol noktalarını birleştirme
  ctx.strokeStyle = "gray";
  ctx.beginPath();
  ctx.moveTo(controlPoints[0].x, controlPoints[0].y);
  controlPoints.forEach(point => ctx.lineTo(point.x, point.y));
  ctx.stroke();

  // Bézier eğrisini çizme
  ctx.strokeStyle = "blue";
  ctx.beginPath();
  for (let t = 0; t <= 1; t += 0.01) {
    const { x, y } = cubicBezier(t, ...controlPoints);
    ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Kuvvet gösterimleri
  drawForces();

  // Eğri üzerindeki daire
  if (animating) {
    const point = cubicBezier(t, ...controlPoints);
    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Animasyonu başlatma
function animate() {
  if (!animating) return;

  const currentPoint = cubicBezier(t, ...controlPoints);
  if (previousPoint) {
    totalDistance += calculateDistance(previousPoint, currentPoint);
    distanceDisplay.textContent = `Toplam Mesafe: ${Math.round(totalDistance)} px`;
  }
  previousPoint = currentPoint;

  // Kuvvetlerin etkisi
  const windEffectX = windSpeed * Math.cos((Math.PI / 180) * windDirection);
  const windEffectY = windSpeed * Math.sin((Math.PI / 180) * windDirection);
  const gravityEffect = gravity;

  // Sürtünmenin etkisi
  t += (0.005 + windEffectX * 0.0001 + gravityEffect * 0.0001) * (1 - friction);

  if (t > 1) t = 0;

  drawBezier();
  requestAnimationFrame(animate);
}

// Etkileşimler
canvas.addEventListener("mousedown", e => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  draggingPoint = controlPoints.find(p => calculateDistance(p, { x: mouseX, y: mouseY }) < 10);
});
canvas.addEventListener("mousemove", e => {
  if (draggingPoint) {
    const rect = canvas.getBoundingClientRect();
    draggingPoint.x = e.clientX - rect.left;
    draggingPoint.y = e.clientY - rect.top;
    drawBezier();
  }
});
canvas.addEventListener("mouseup", () => draggingPoint = null);

// Kontrol butonları
playButton.addEventListener("click", () => {
  animating = true;
  animate();
});
pauseButton.addEventListener("click", () => animating = false);
resetButton.addEventListener("click", () => {
  t = 0;
  totalDistance = 0;
  previousPoint = null;
  distanceDisplay.textContent = `Toplam Mesafe: 0 px`;
  drawBezier();
});

// Kuvvetler kontrol
windSpeedInput.addEventListener("input", e => {
  windSpeed = parseFloat(e.target.value);
  windSpeedDisplay.textContent = windSpeed;
});
windDirectionInput.addEventListener("input", e => {
  windDirection = parseInt(e.target.value);
  windDirectionDisplay.textContent = windDirection;
});
gravityInput.addEventListener("input", e => {
  gravity = parseFloat(e.target.value);
  gravityDisplay.textContent = gravity;
});
frictionInput.addEventListener("input", e => {
  friction = parseFloat(e.target.value);
  frictionDisplay.textContent = friction;
});

resetForcesButton.addEventListener("click", () => {
  windSpeed = 0;
  windDirection = 0;
  gravity = 0;
  friction = 0.05;
  windSpeedInput.value = 0;
  windDirectionInput.value = 0;
  gravityInput.value = 0;
  frictionInput.value = 0.05;
  windSpeedDisplay.textContent = 0;
  windDirectionDisplay.textContent = 0;
  gravityDisplay.textContent = 0;
  frictionDisplay.textContent = 0.05;
  drawBezier(); 
});

// Sayfa yüklendiğinde başlat
window.onload = () => {
  drawBezier(); 
};

