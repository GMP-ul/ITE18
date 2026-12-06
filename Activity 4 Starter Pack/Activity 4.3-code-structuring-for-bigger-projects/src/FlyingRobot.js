import Robot from "./robot"

export default class FlyingRobot extends Robot{
    constructor(name, legs){
        super(name, legs)
        this.canFly = true
        console.log(`This can fly? ${this.canFly}`)
    }
    takeOff(){
        console.log(`Have a good flight ${this.name}`)
    }
    land(){
        console.log(`Welcome back ${this.name}`)
    }
    sayHi(){
        console.log(`Hello! My name is ${this.name} and I am a flying robot`)
    }
}