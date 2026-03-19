function wrapInArray <T> (item : T) : T[]{
  return [item]
}

wrapInArray("Malasla")
wrapInArray(42)
wrapInArray({flavor : "Ginger"})


function pair<A,B> (a: A, b:B):[A,B]{
  return [a,b]
}


pair("masala",20)
pair("masala", {flavor : "Ginger"})

interface Boc<T>{
  content : T
}

// const numberBox : Box<number> = {content : 10}
// const numberBoxCup : Box<string> = {content : "10"}

// general world use case ??


interface ApiPromise<T>{
  status : number,
  data :T
}
const res : ApiPromise<{flavor : string}> = {
  status : 200,
  data : {flavor : "masala"}
}


// 3: 29: 29