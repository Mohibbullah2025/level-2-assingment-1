
function filterEvenNumbers(arr:number[]):number[]{
    const evenArray:number[]=[];
    for(let num of arr){
        if (num%2===0) {
            evenArray.push(num)
        }
    }
    return evenArray;
}


function reverseString(str:string):string{
   const reversedStr=str.split('').reverse().join('');
    return reversedStr;
}

type StringOrNumber = string | number;
function checkType(input:StringOrNumber):StringOrNumber{
    if(typeof(input)=="number"){
        return "Number"
    }
    else{
        return "String";
    }
}


function getProperty<T, K extends keyof T>(obj:T, key:K){
    return obj[key]
}
const user = { id: 1, name: "John Doe", age: 21 };


interface Book{
    title:string;
    author:string;
    publishedYear:number;
}

function toggleReadStatus(status:Book):Book & {isRead:boolean}{
    const isRead= true;
    const addReadStatus = {...status,isRead}
    return addReadStatus;
}

class Person{
    name:string;
    age:number;

    constructor(name:string, age:number){
        this.name=name;
        this.age=age;
    }
}

class Student extends Person{
    grade:string;
    constructor(name:string, age:number, grade:string){
        super(name,age);
        this.grade=grade;
    }
    getDetails(){
        const details= `Name:${this.name}, Age:${this.age}, Grade:${this.grade}`;
        return details;

    }
}

function getIntersection(arr1:number[], arr2:number[]):number[]{
    const presentInBoth:number[]=[];
    
    for(const num of arr1){
        if(arr2.includes(num) && (!presentInBoth.includes(num))){
            presentInBoth.push(num)
        }
    }
    return presentInBoth;
}

