function addNumbers() {
  const n1 = parseFloat(document.getElementById('num1').value);
  const n2 = parseFloat(document.getElementById('num2').value);
  const result = n1 + n2;

  document.getElementById('result').innerText =
    isNaN(result) ? "Please enter valid numbers!" : `Result: ${result}`;
}
function findCircleArea() {
  let r = parseFloat(document.getElementById('radius').value);
  let area = Math.PI * r * r;

  if (isNaN(area)) {
    document.getElementById('result').textContent = "Please enter a valid radius!";
  } else {
    document.getElementById('result').textContent = "Area: " + area.toFixed(2);
  }
}
function findSphereVolume() {
  let r = parseFloat(document.getElementById('radiusSphere').value);
  let volume = (4 / 3) * Math.PI * Math.pow(r, 3);

  if (isNaN(volume)) {
    document.getElementById('result').textContent = "Please enter a valid radius!";
  } else {
    document.getElementById('result').textContent = "Volume: " + volume.toFixed(2);
  }
}
function findTriangleArea() {
  let base = parseFloat(document.getElementById('base').value);
  let height = parseFloat(document.getElementById('height').value);
  let area = 0.5 * base * height;

  if (isNaN(area)) {
    document.getElementById('result').textContent = "Please enter valid numbers!";
  } else {
    document.getElementById('result').textContent = "Area: " + area.toFixed(2);
  }
}
