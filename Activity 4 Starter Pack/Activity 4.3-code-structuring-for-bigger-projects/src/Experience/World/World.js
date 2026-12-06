import Experience from "../Experience.js"
import * as THREE from 'three'
import Environment from "./Environment.js"
import Floor from './Floor.js'
import Fox from "./Fox.js"


export default class World{
    constructor(){
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        // console.log('World created!')
        this.resources.on('ready', () =>{
            this.floor = new Floor()
            this.fox = new Fox()
            this.environment = new Environment()
        })

        //Test mesh
        // const testMesh = new THREE.Mesh(
        //     new THREE.BoxGeometry(1,1,1),
        //     new THREE.MeshBasicMaterial()
        // )
        // this.scene.add(testMesh)

        //Lights
        // this.environment = new Environment()
    }
    update(){
        if(this.fox) this.fox.update()
    }
}