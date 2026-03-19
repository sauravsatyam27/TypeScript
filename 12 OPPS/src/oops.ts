
// class Chai {
//   flavor : string;
//   price : number

//   // constructor(flavor: string, price : number){
//   //   this.flavor = flavor
//   //   this.price = price
//   // }

//   constructor(flavor: string, price : number){
//     this.flavor = flavor
//     console.log(this)
//   }
// }


// const masalaChai = new Chai("Ginger", 20)
// masalaChai.flavor = "masala"

// Acess Modifiers

class Chai{
  public flavor : string = "Masala"

  private secretIngredients = "Cardamom"
  reveal(){
    return this.secretIngredients // this fine can not access 
  }

}


class Shop {
  protected shopName = "Chai corner"
}

class Branch extends Shop {
  getName(){
    return this.shopName // ok

  }
}


// class Walet {
//   #balace = 200

//   getBalance(){
//     return this .#balace
//   }
// }

// const w = new Walet()

class Cup {
  readonly capacity : number = 250

  constructor (capacity : number){
    this.capacity = capacity
  }
}


class ModernChai {
  private _sugar = 2

  get sugar(){
    return this._sugar
  }

  set sugar(value: number){
    if(value>5) throw new Error("Too sweet");
    this._sugar = value
  }
}

const c = new ModernChai()
c.sugar = 3


class EkChai {
  static shopName = "ChaiCode caffe"

  constructor(flavour : string){}
}

console.log(EkChai.shopName)

abstract class Drink{
  abstract make (): void
}

class MyChai extends Drink{
  make(){
    console.log("Brewing Chai")
  }
}


class Heater{
  heat(){}
}

class ChaiMaker{
  constructor(private heater : Heater){}

  make(){
    this.heater.heat
  }
}

// 3:07