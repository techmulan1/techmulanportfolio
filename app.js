import * as THREE from 'https://cdn.skypack.dev/three@0.129.0/build/three.module.js';
import {GLTFLoader } from 'https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js';


const camera = new THREE.PerspectiveCamera(
    10,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 13;

const scene = new THREE.Scene();
let bee;
const loader = new GLTFLoader();
loader.load('/stylized_flying_bee_bird_rigged.glb',
    function(gltf) {
        bee = gltf.scene;
        scene.add(bee);
    },
    function(xhr){},
    function(error) {}   
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerHeight, window.innerWidth);
document.getElementById('container3d').appendChild(renderer.domElement);