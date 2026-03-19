function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return ` Making ${kind} chai...`;
  }
  return `Chai Order : ${kind}`;
}


function serveChai(msg? : string){
  if(msg){
    return `Serving default masala chai`
  }
  return ` serving default masala chai`;
}

function orderChai(size: "small" | "medium" | "large" | number){
  if(size === "small"){
    return `Small cutting Chai...`
  }

  if(size === 'medium' || size === "large"){
    return `Make Extra chai`
  }

  return `Chai order #${size}`
}



class Kulhad{
  serve(){
    return `Serving Kulhad Chaii.....`
  }
}


class Cutting{
  serve(){
    return `Serving Kulhad Chaii.....`
  }
}

function serve(chai: Kulhad | Cutting){
  if(chai instanceof Kulhad){
    return chai.serve(); 
  }
}

type ChaiOrder = {
  type: string
  sugar: number
}

function isChaiOrder(obj:any):obj is ChaiOrder{
  return(
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.type === "number"
  )
}


function serveOrder(item:ChaiOrder | string){
  if(isChaiOrder(item)){
    return `Serving ${item.type} chai with ${item.sugar} sugar`
  }
  return `Serving custom chai : ${item}`
}



type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElaichiChai = {type: "elaichi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai



function MakeChai(order: Chai){
  switch (order.type) {
     case "masala":
      return `Masala Chai`
      break;
     case "elaichi":
      return `Elaichi Chai`
      break;
     case "ginger":
      return `Ginger Chai`
      break;

      default:
        break;
  }
   

}


function brew(order: MasalaChai | GingerChai) {
if ("spicelevel" in order) {

  }

}

// function isStringArray(arr: unknown): arr is string[]{
  
// }