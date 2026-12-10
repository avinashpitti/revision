const x=[3,6]
x.push([8,9])
console.log(x)
console.log(typeof(x))

y=`avinash`
console.log(typeof(y))
console.log(`hello, ${y}`)
console.log(y.length)
console.log(y.toUpperCase())

// boolean
let value=0
console.log(value)
console.log(typeof(value))

let z=null
console.log(z)
console.log(typeof(z))

let u
console.log(u)
console.log(typeof(u))

// symbol
let id1=Symbol("id")
let id2=Symbol("id")
console.log(id1==id2)
console.log(id1===id2)
console.log(typeof(id1))

// everything that is not primitive is an object
let obj={name:"Alice",age:30}
console.log(typeof(obj))
let arr=[12,"avinash",4.6]
console.log(typeof(arr))

// type conversion
// implicit
console.log(2+"2")
console.log(2+"2"+2)
console.log(2+2+"2")
console.log("2"+2+2)

// explicit
console.log(Number("34"))
console.log(Number("avinash")) //NaN

console.log(null==undefined)
console.log(null===undefined)