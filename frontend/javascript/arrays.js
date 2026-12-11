let langs=['python','ruby','java']

langs.push('sql')
console.log(langs)

for (let lang of langs){
    console.log(lang);
}

console.log(langs[2])

langs[1]="c language"
console.log(langs)

langs.unshift('php')
console.log(langs);

console.log(langs.includes('java'));
console.log(langs.length)

for (let lang of langs){
    console.log(lang);
}


let nums=[1,2,3,4,5,6]
// map
let doubled=nums.map(nums=>nums*2)
let tripled=nums.map(nums=>nums*3)
let squared=nums.map(nums=>nums*nums)
console.log(doubled)
console.log(tripled)
console.log(squared)

// filter : filter() returns a new array containing only elements that satisfy a condition
const evens=nums.filter(nums=>nums%2==0)
console.log(evens)

const res=nums.filter(n=>n%2==0).map(nums=>nums**3)
console.log(res)
// filter return all the matching elements, find returns only the first matching element
const finding=nums.find(nums=>nums>3)
console.log(finding)

// reduce : reduce() processes all elements and combines them into a single accumulated result
const total_nums=nums.reduce((total,num)=>{
    return total+num;
},0);
console.log(total_nums)

const employees = [
    { name: "Rahul", salary: 30000 },
    { name: "Priya", salary: 50000 },
    { name: "Amit", salary: 40000 },
    { name: "Sneha", salary: 60000 }
];

const emps=employees.filter(employees=>employees.salary>40000)
console.log(emps)

const emp=employees.find(employees=>employees.salary>40000)
console.log(emp)

const total_salary=employees.reduce((total,emp)=>{
    return total+emp.salary;
},0);
console.log(total_salary);