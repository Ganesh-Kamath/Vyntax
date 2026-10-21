const fs = require('fs');
const path = require('path');
const https = require('https');
const THREE = require('three');
const { GLTFExporter } = require('three/examples/jsm/exporters/GLTFExporter.js');

if (typeof FileReader === 'undefined') {
  global.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend();
        if (this.onload) this.onload();
      });
    }
  };
}

const modelsDir = path.resolve(__dirname, '../../public/models');
if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: HTTP ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`Downloaded ${path.basename(dest)} (${fs.statSync(dest).size} bytes)`);
        resolve();
      });
    }).on('error', reject);
  });
}

function exportSceneToGLB(scene, filename) {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      scene,
      (buffer) => {
        const dest = path.join(modelsDir, filename);
        fs.writeFileSync(dest, Buffer.from(buffer));
        console.log(`Exported ${filename} (${fs.statSync(dest).size} bytes)`);
        resolve(dest);
      },
      (error) => reject(error),
      { binary: true }
    );
  });
}

async function createPrismModel() {
  const scene = new THREE.Scene();
  scene.name = 'VyntaxAscendingPrism';

  // Upper ascending prism pyramid
  const upperGeo = new THREE.ConeGeometry(1.2, 2.0, 4, 1);
  upperGeo.rotateY(Math.PI / 4);
  const upperMat = new THREE.MeshStandardMaterial({
    color: 0x00F5D4, // Hyper Cyan
    metalness: 0.85,
    roughness: 0.15,
    emissive: 0x003B33,
    flatShading: true
  });
  const upperMesh = new THREE.Mesh(upperGeo, upperMat);
  upperMesh.position.y = 0.5;
  scene.add(upperMesh);

  // Lower inverted foundation pyramid
  const lowerGeo = new THREE.ConeGeometry(1.2, 1.2, 4, 1);
  lowerGeo.rotateY(Math.PI / 4);
  lowerGeo.rotateX(Math.PI);
  const lowerMat = new THREE.MeshStandardMaterial({
    color: 0x7928CA, // Syntax Violet
    metalness: 0.9,
    roughness: 0.2,
    emissive: 0x220A3C,
    flatShading: true
  });
  const lowerMesh = new THREE.Mesh(lowerGeo, lowerMat);
  lowerMesh.position.y = -1.1;
  scene.add(lowerMesh);

  // Floating quantum orbital telemetry ring
  const ringGeo = new THREE.TorusGeometry(1.6, 0.05, 16, 64);
  ringGeo.rotateX(Math.PI / 2.3);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x00F5D4,
    metalness: 0.95,
    roughness: 0.1,
    emissive: 0x00F5D4,
    emissiveIntensity: 0.4
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.y = -0.1;
  scene.add(ringMesh);

  // Floating accent data beads
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const beadGeo = new THREE.OctahedronGeometry(0.12, 0);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF,
      emissive: 0x00F5D4,
      metalness: 0.9,
      roughness: 0.1
    });
    const bead = new THREE.Mesh(beadGeo, beadMat);
    bead.position.set(Math.cos(angle) * 1.6, -0.1 + Math.sin(angle) * 0.2, Math.sin(angle) * 1.6);
    scene.add(bead);
  }

  await exportSceneToGLB(scene, 'vyntax-prism.glb');
}

async function createTrophyModel() {
  const scene = new THREE.Scene();
  scene.name = 'VyntaxMilestoneTrophy';

  // Base pedestal
  const baseGeo = new THREE.CylinderGeometry(0.9, 1.1, 0.35, 8);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x161D31,
    metalness: 0.8,
    roughness: 0.25
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = -1.2;
  scene.add(base);

  // Stem
  const stemGeo = new THREE.CylinderGeometry(0.2, 0.35, 0.7, 12);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xFFD166, // Trophy Gold
    metalness: 0.9,
    roughness: 0.15,
    emissive: 0x3D2E00
  });
  const stem = new THREE.Mesh(stemGeo, goldMat);
  stem.position.y = -0.7;
  scene.add(stem);

  // Cup body
  const cupGeo = new THREE.CylinderGeometry(1.0, 0.4, 1.3, 8);
  const cup = new THREE.Mesh(cupGeo, goldMat);
  cup.position.y = 0.25;
  scene.add(cup);

  // Floating gem inside trophy
  const gemGeo = new THREE.OctahedronGeometry(0.4, 0);
  const gemMat = new THREE.MeshStandardMaterial({
    color: 0x00F5D4,
    metalness: 0.7,
    roughness: 0.1,
    emissive: 0x00F5D4,
    emissiveIntensity: 0.6
  });
  const gem = new THREE.Mesh(gemGeo, gemMat);
  gem.position.y = 1.2;
  scene.add(gem);

  // Handles
  for (const sign of [-1, 1]) {
    const handleGeo = new THREE.TorusGeometry(0.45, 0.08, 12, 24, Math.PI);
    handleGeo.rotateZ(sign * Math.PI / 2);
    const handle = new THREE.Mesh(handleGeo, goldMat);
    handle.position.set(sign * 0.95, 0.25, 0);
    scene.add(handle);
  }

  await exportSceneToGLB(scene, 'vyntax-trophy.glb');
}

async function createCompanionModel() {
  const scene = new THREE.Scene();
  scene.name = 'VyntaxCompanionBot';

  // Companion head / orb
  const headGeo = new THREE.SphereGeometry(1.0, 24, 24);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0x1A2238,
    metalness: 0.75,
    roughness: 0.25
  });
  const head = new THREE.Mesh(headGeo, headMat);
  scene.add(head);

  // Expressive curved visor
  const visorGeo = new THREE.CylinderGeometry(1.02, 1.02, 0.4, 32, 1, true, -Math.PI / 3, (2 * Math.PI) / 3);
  visorGeo.rotateY(-Math.PI / 2);
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x00F5D4,
    emissive: 0x00F5D4,
    emissiveIntensity: 0.8,
    metalness: 0.2,
    roughness: 0.1
  });
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.position.y = 0.1;
  scene.add(visor);

  // Antenna
  const antennaGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.4, 8);
  const antennaMat = new THREE.MeshStandardMaterial({
    color: 0x94A3B8,
    metalness: 0.9,
    roughness: 0.1
  });
  const antenna = new THREE.Mesh(antennaGeo, antennaMat);
  antenna.position.y = 1.15;
  scene.add(antenna);

  const tipGeo = new THREE.SphereGeometry(0.12, 16, 16);
  const tipMat = new THREE.MeshStandardMaterial({
    color: 0x7928CA,
    emissive: 0x7928CA,
    emissiveIntensity: 0.7,
    roughness: 0.2
  });
  const tip = new THREE.Mesh(tipGeo, tipMat);
  tip.position.y = 1.38;
  scene.add(tip);

  // Hover propulsion ring
  const ringGeo = new THREE.TorusGeometry(0.85, 0.07, 16, 32);
  ringGeo.rotateX(Math.PI / 2);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x00F5D4,
    emissive: 0x00F5D4,
    emissiveIntensity: 0.5,
    metalness: 0.9,
    roughness: 0.1
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = -0.9;
  scene.add(ring);

  await exportSceneToGLB(scene, 'vyntax-companion.glb');
}

async function main() {
  console.log('Generating Vyntax 3D Models in public/models/ ...');
  try {
    await createPrismModel();
    await createTrophyModel();
    await createCompanionModel();
  } catch (err) {
    console.error('Error generating procedural models:', err);
  }

  try {
    const duckDest = path.join(modelsDir, 'duck.glb');
    await downloadFile('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Duck/glTF-Binary/Duck.glb', duckDest);
  } catch (err) {
    console.warn('Khronos Duck.glb download failed, proceeding with procedural models:', err.message);
  }
  console.log('Finished model generation.');
}

main();
