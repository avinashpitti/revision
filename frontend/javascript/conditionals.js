let day=1

switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid");
}


for(let i=1;i<=5;i++){
    console.log(i)
}

let j=10
while(j>=5){
    console.log(j)
    j--
}

let k=20
do{
    console.log(k);
    k--;
}while(k<=15); // it runs atleast one time even if the condition is wrong

const skills=['Python','Java',"FastAPI"]
// for... of
for (let skill of skills){
    console.log(skill);
}

const student={
    name:"Rahul",
    age:22,
    city:"Bengaluru"
}

for (let key in student){
    console.log(key,student[key])
}