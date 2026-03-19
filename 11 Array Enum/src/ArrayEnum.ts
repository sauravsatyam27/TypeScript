const chaiFlavours : string[] = ["Masala", "Adrak"]
const chaiPrice : number[] = [10,20]

const rating : Array<number> = [4,5,6]

type Chai = {
  name : string;
  price: number
}

const menu : Chai[] = 
[
      {name : "Masala", price : 15},
      {name : "Adrak",  price : 25}
]


// Q. --> 02 : 33 ___________________________            |
//                                                       |
// -----------------  -- |1|2|3|4| --  ----------------- |
//                ___________________________            |


const cities : readonly string[] = ["Delhi","Jaipur"]
// cities.push("pune")

const table : number[][] =[
  [1,2,3],
  [3,4,6]
]


let chaiTupple : [string, number];
chaiTupple = ["Masala",24] 
//chaiTupple = [23,"Masala"]  // jo format doge wahi format chaiye hoga tuple ka


let userInfo : [string, number, boolean?]
userInfo = ["hitehs",100]
userInfo = ["hitehs",100,true]

//onst location : readonly [number, number] = [28.55,32.22]

const childItem : [name : string, price: number] = ["Masala",23]



enum CupSize {
  SMALL,
  MEDIUM,
  LARGE
}

const size = CupSize.LARGE

enum Status {
  PENDING = 100,
  SERVED, //101
  CANCELLED //102
}


enum ChaiType {
  MASALA = "masala",
  GINGER = "ginger"
}

function makeChai(type: ChaiType){
  console.log(`MAking : ${type}`);
}


makeChai(ChaiType.GINGER)
// makeChai("masala")

enum RandomEnum {
  ID = 1,
  NAME = "chai"
}

const enum Sugars { 
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3
}


let t: [string,number] = ["chai", 10]
t.push("extra")