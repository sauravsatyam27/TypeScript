interface Chai {
  flavor: string
  price: number
}

const masala:Chai = {
  flavor : "masala",
  price : 30
}

interface Shop {
  readonly id:number
  name : string
}

const s : Shop = {id : 1, name: "ChaiCode caffe"}
// s.id = 2

interface DiscountCalculator{
  (price: number): number
}

const apply50 : DiscountCalculator = (p) => p * 0.5

interface TeaMachine {
  start() : void;
  stop() : void
}


const machine : TeaMachine = {
  start(){
    console.log("Start")
  },

  stop(){
    console.log("Stop")
  }
}

// index signature

// interface ChaiRating {
//   [flavor: string] : number
// }

// const ratings : ChaiRatings = {
//   masala : 4.5,
//   ginger : 4.5
// }


interface User {
  name : string
}
interface User {
  age : number
}

// cosnt u :User = {
//   name  : "Hitesh"
// }


interface A {a: string}
interface B {b : string}

interface C extends A,B {}