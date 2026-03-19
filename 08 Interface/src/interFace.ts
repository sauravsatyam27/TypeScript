type ChaiOrder = {
  type:string; 
  sugar: number; 
  strong: boolean
};

function makeChai (order:ChaiOrder){
  console.log(order)
}

function serveChai (order: ChaiOrder){
  console.log(order )
}

// type TeaRecipe = {
//   water: number;
//   milk : number
// }
interface TeaRecipe  {
  water: number;
  milk : number
}

// class MasalaChai implements TeaRecipe{
//     water = 100;
//     milk = 100
// }

// type CupSize = "small" | "large"

interface CupSize { 
  size : "small" | "large" 
}

class Chai implements CupSize{
   size : "small" | "large" = "large";
}
// class Chai implements CupSize{
//   //A class can only implement an object type or intersection of object types with statically known members.

// }

// type Response = {ok: true} | {ok: false}
// class myRes implements Response{
//   ok: boolean = true; // A class can only implement an object type or intersection of object types with statically known members.
// }



type TeaType = " masala" | "ginger" | "lemon"

function orderChai (t: TeaType){
  console.log(t)
}

type BaseChai = {teaLeaves : number}
type Extra = {masala : number}

type MasalaChai = BaseChai & Extra
const cup : MasalaChai ={
  teaLeaves : 2,
  masala : 1
}

type User = { 
  username : string;
  bio ?: string
}

const u1 : User = {username : "Rocky"}
const u2 : User = {username : "Sammy", bio : "hitesh.ai"}

type Config = { 
  readonly appName : string
  version : number
}

const cfg : Config = {
  appName : "MasterJi",
  version : 1
}

// cfg.appName = "ChaiCode" 1:58