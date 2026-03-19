import console = require("node:console");

let response: any = "42";

// Forcefull type assertartion

let numericLength : number = (response as string).length

type Book = {
  name : string;
}

let bookString = '{"name" : "who moved my cheese"}';
let bookObject = JSON.parse(bookString) as Book // forcefull ki tum mano ki bookObject datatype Book ka hi hai


const inputElemet = document.getElementById("username") as HTMLInputElement



// Unknow vs any

let value : any

value = "chai"
value = [1,2,3]
value = 2.5
value.toUpperCase()

let newValue : unknown

newValue = "chai"
newValue = [1,2,3]
newValue = 2.5
//newValue.toUpperCase() // 'newValue' is of type 'unknown'.

// if(typeof value === "string"){
//   newValue.toUpperCase();
// }


// try catch block

try{

} catch(error){
  if(error instanceof Error){
    console.log(error.message)
  }

  console.log("Error", error);
}


// cosnt data : unknown = "Chai or Code"
// const strData : string = data as string

type Role = "admin" | "user"
function redirectBasedOnRole(role: Role): void{
  if(role === "admin"){
    console.log("redirecting to admin dashboard")
    return
  }

  if(role === "user"){
    console.log("Redirecting to user dashboard")
    return
  }
  role;
}

function neverReturn(): never{
  while(true){}
}