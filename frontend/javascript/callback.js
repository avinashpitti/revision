// a callback is a function passed as an argument to another function.

function greet(name,callback){
    console.log("Hello "+name);
    callback();
}

function message(){
    console.log("Welcome to JavaScript");
}

greet("Rahul",message)


console.log("Start");
setTimeout(() => {
    console.log("Task completed");
}, 2000);
console.log("End");

function greets(callback){
    console.log("Hello");
    callback();
}

function welcome(){
    console.log("Welcome");
}

greets(welcome)

// creating a promise
const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Operation successful!");
    } else {
        reject("Operation failed!");
    }

});
console.log(myPromise);

const promise=new Promise((resolve,reject)=>{
    resolve("success");
});

promise
    .then(result=>console.log(result))
    .catch(error=>console.log(error))
    .finally(()=>console.log("Finished"));