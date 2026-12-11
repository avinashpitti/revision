function greet(name){
    console.log("Hello "+name);
    console.log(`Hello, ${name}`);
}
greet("avinash")
console.log(typeof(greet))

// return statement
function add(a,b){
    return a+b;
}
result=add(4,7)
console.log(result)
console.log(typeof(add))

// arrow function
const multiplication=(a,b)=>{
    return a*b
}
console.log(multiplication(4,7));

// short arrow function(implicit function)
const div=(a,b)=>a/b
console.log(div(10,3));

function subtract(a,b){
    return a-b
}
console.log(subtract(8,5))
console.log(subtract(8,23))

const sub=(a,b)=> a-b
console.log(sub(72,14))

const subt =(a,b)=>{
    return a-b
}
console.log(subt(23,12))

function greeting(name="rajesh"){
    return `HI, ${name}`
}
console.log(greeting("hrithik"));
console.log(greeting());


const square=(num)=> num*num
console.log(square(5))