import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default class GLTF {

    constructor(sceneURL,canvasElementId) {
        this.setScene;
        this.setCanvas(canvasElementId);
        this.loadGLTF(sceneURL);
        console.log(this);
        //this.setCameras();
        
        this.createGroup();
        this.setRenderer();
    }

    loadGLTF(sceneURL) {
        const loader = new GLTFLoader();
        loader.load(
            sceneURL,
            (gltf) => {
                this.group.add(gltf.scene);
                this.gltf = gltf;
                this.mixer = new THREE.AnimationMixer(gltf.scene);
                this.action1 = this.mixer.clipAction(gltf.animations[0]);
                this.activeAction = this.action1;
                this.activeAction.play();
            }
        )
    }

    createGroup() {
        this.group = new THREE.Group();
    }

    setScene() {
        this.scene = new THREE.Scene();
    }

    setCanvas(canvasElementId) {
        this.canvas = document.getElementById(canvasElementId);
    }

    setRenderer() {
        this.renderer = new THREE.WebGLRenderer({canvas: this.canvas});
        this.renderer.setSize(window.innerWidth,window.innerHeight);
    }

    setCameras() {
        console.log(this)
        this.camera = new THREE.PerspectiveCamera(
            // FOV
            
            this.gltf.cameras[0].fov,
            // Initial Aspect Ratio
            window.innerWidth/window.innerHeight,
            // Near Clip
            this.gltf.cameras[0].near,
            // Far Clip
            this.gltf.cameras[0].far
        )
        this.camera.parent = this.gltf.camera.parent;
    }

}