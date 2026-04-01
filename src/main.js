import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

document.querySelector('#app').innerHTML = `
  <div>
    <h1>AI Prototypes</h1>
    <div id="prototype1">
      <h2>3D Asset Pipeline</h2>
      <input type="text" id="textInput" placeholder="Enter description (e.g., yellow hard hat)">
      <input type="file" id="imageInput" accept="image/*">
      <button id="generateBtn">Generate 3D Model</button>
      <div id="viewer" style="width: 400px; height: 400px; border: 1px solid black;"></div>
      <p id="summary"></p>
    </div>
    <div id="prototype2">
      <h2>Avatar Animation</h2>
      <input type="text" id="commandInput" placeholder="Enter command (e.g., walk to the table)">
      <button id="animateBtn">Animate</button>
      <div id="avatarViewer" style="width: 400px; height: 400px; border: 1px solid black;"></div>
      <p id="explanation"></p>
    </div>
  </div>
`

// Prototype 1: 3D Model Viewer
const scene1 = new THREE.Scene();
const camera1 = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
const renderer1 = new THREE.WebGLRenderer();
renderer1.setSize(400, 400);
document.getElementById('viewer').appendChild(renderer1.domElement);

camera1.position.z = 5;
const controls1 = new OrbitControls(camera1, renderer1.domElement);

// Add lighting
const light1 = new THREE.AmbientLight(0x404040);
scene1.add(light1);

function animate1() {
  requestAnimationFrame(animate1);
  controls1.update();
  renderer1.render(scene1, camera1);
}
animate1();

// Prototype 2: Avatar Viewer
const scene2 = new THREE.Scene();
const camera2 = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
const renderer2 = new THREE.WebGLRenderer();
renderer2.setSize(400, 400);
document.getElementById('avatarViewer').appendChild(renderer2.domElement);

camera2.position.z = 5;
const controls2 = new OrbitControls(camera2, renderer2.domElement);

// Add lighting
const light2 = new THREE.AmbientLight(0x404040);
scene2.add(light2);

// Placeholder avatar (cube)
const avatarGeometry = new THREE.BoxGeometry(1, 2, 0.5);
const avatarMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const avatar = new THREE.Mesh(avatarGeometry, avatarMaterial);
scene2.add(avatar);

function animate2() {
  requestAnimationFrame(animate2);
  controls2.update();
  renderer2.render(scene2, camera2);
}
animate2();

// Event listeners
document.getElementById('generateBtn').addEventListener('click', () => {
  const text = document.getElementById('textInput').value.toLowerCase();
  const file = document.getElementById('imageInput').files[0];

  // Clear previous model
  while (scene1.children.length > 1) {
    scene1.remove(scene1.children[1]);
  }

  // Mock AI generation based on text
  let geometry, material, summary;
  if (text.includes('hat') || text.includes('helmet')) {
    // Hard hat: cylinder with brim
    geometry = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 32);
    material = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    summary = "This hard hat is commonly used in construction for head protection.";
  } else if (text.includes('hammer') || text.includes('tool')) {
    // Hammer: box with handle
    geometry = new THREE.BoxGeometry(0.2, 1, 0.1);
    material = new THREE.MeshBasicMaterial({ color: 0x8B4513 });
    summary = "This tool is commonly used in construction for fastening metal parts.";
  } else {
    // Default sphere
    geometry = new THREE.SphereGeometry(0.5, 32, 32);
    material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
    summary = "This is a generated 3D model based on your description.";
  }

  const model = new THREE.Mesh(geometry, material);
  scene1.add(model);

  document.getElementById('summary').textContent = summary;
});

document.getElementById('animateBtn').addEventListener('click', () => {
  const command = document.getElementById('commandInput').value.toLowerCase();

  // Reset avatar position/rotation for demo
  avatar.position.set(0, 0, 0);
  avatar.rotation.set(0, 0, 0);

  let explanation;
  if (command.includes('walk') || command.includes('move')) {
    // Simulate walking: move forward
    avatar.position.x += 2;
    explanation = "The avatar walked to the specified location, demonstrating movement in a training scenario.";
  } else if (command.includes('wave')) {
    // Simulate waving: rotate arm (simplified as whole rotation)
    avatar.rotation.z += Math.PI / 4;
    explanation = "The avatar waved hello, showing friendly interaction in human training.";
  } else if (command.includes('point') || command.includes('show')) {
    // Simulate pointing: rotate
    avatar.rotation.y += Math.PI / 4;
    explanation = "The avatar pointed at the object, indicating direction in safety training.";
  } else {
    explanation = "Command not recognized. Try 'walk', 'wave', or 'point'.";
  }

  document.getElementById('explanation').textContent = explanation;
});