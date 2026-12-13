// async : when you place async before a function, that function always returns a promise
async function greet(){
    return "Hello!";
}
console.log(greet());
// To access a value
greet().then(result=>{
    console.log(result);
})

async function test() {
    return 100;
}

test().then(result => console.log(result));

function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Hello");
        }, 1000);
    });
}

async function display() {
    console.log("Start");

    const result = await getData();

    console.log(result);
    console.log("End");
}

display();

const student={
    f_name:"rahul",
    age:22
}
console.log(JSON.stringify(student));
console.log(student);