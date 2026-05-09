import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GLTF from './src/gltf';

const gltf1 = {url:'public/scenes/test.glb',canvas:'gltf1'};
const gltf = new GLTF(gltf1.url,gltf1.canvas);