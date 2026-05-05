


import * as THREE from 'https://esm.sh/three@0.129.0';
import { GLTFLoader } from 'https://esm.sh/three@0.129.0/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from 'https://cdn.skypack.dev/gsap';

// --- Scene Setup ---
const camera = new THREE.PerspectiveCamera(10, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 13;

const scene = new THREE.Scene();
let bee;
let mixer;
const loader = new GLTFLoader();

const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
scene.add(ambientLight);

const topLight = new THREE.DirectionalLight(0xffffff, 1);
topLight.position.set(500, 500, 500);
scene.add(topLight);

// --- Renderer ---
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
const container = document.getElementById('container3d');
if (container) {
    container.appendChild(renderer.domElement);
}

loader.load('demon_bee_full_texture.glb',
    function (gltf) {
        bee = gltf.scene;
        bee.scale.set(0.4, 0.4, 0.4);
        scene.add(bee);

        mixer = new THREE.AnimationMixer(bee);
        if (gltf.animations.length > 0) {
            mixer.clipAction(gltf.animations[0]).play();
        }
        modelMove();
    }
);

const reRender3D = () => {
    requestAnimationFrame(reRender3D);
    renderer.render(scene, camera);
    if (mixer) mixer.update(0.02);
};
reRender3D();

// --- Positions ---
let arrPositionModel = [
    { id: 'marquee', position: { x: 1.5, y: 0.1, z: -12 }, rotation: { x: 0.5, y: -0.5, z: 0 } },
    { id: 'abtxt', position: { x: -1, y: 0.1, z: -10 }, rotation: { x: 0.5, y: 1, z: 0 } },
    { id: 'clientsec', position: { x: 1.5, y: 0.1, z: -8 }, rotation: { x: 0.5, y: -0.5, z: 0 } },
    { id: 'projectsec', position: { x: -1, y: 0.1, z: -10 }, rotation: { x: 0.5, y: 1, z: 0 } },
    { id: 'foot', position: { x: 0.1, y: 0.1, z: -5 }, rotation: { x: 1, y: 3, z: 0 } },
];

const modelMove = () => {
    const sections = document.querySelectorAll('.section');
    let currentSection;

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 3) {
            currentSection = section.id;
        }
    });

    let activePos = arrPositionModel.find((val) => val.id == currentSection);

    if (activePos && bee) {
        gsap.to(bee.position, {
            x: activePos.position.x,
            y: activePos.position.y,
            z: activePos.position.z,
            duration: 3,
            ease: "power1.out"
        });

        gsap.to(bee.rotation, {
            x: activePos.rotation.x,
            y: activePos.rotation.y,
            z: activePos.rotation.z,
            duration: 3,
            ease: "power1.out"
        });
    }
};

window.addEventListener('scroll', () => {
    if (bee) modelMove();
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});