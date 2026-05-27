How do the four pillars of OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation—help manage logic and reduce complexity in large-scale TypeScript projects?

আমরা যখন typescript দিয়ে কোনো বড় প্রোজেক্ট তৈরি করি তা মেইনটেইন করা অনেক কঠিন হয়ে পড়ে। তবে OOP ব্যবহার করেই এই বড় প্রোজেক্টকে সুন্দরভাবে মেইনটেইন করা যাই। OOP এর ৪ টা পিলার আছে। 
১। Inheritance: আমারা বংশানুক্রমে যেমন অনেক বৈশিষ্ট পেয়ে থাকি তেমনই কোনো parent class থেকে child class property, method পাঠনোকেই Inheritance বলে। Inheritance ব্যবহার করে আমরা DRY প্রিন্সিপাল মেনে চলতে পারি। একই code বারবার লেখা লাগে না। যেমনঃ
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

২/ Polymorphism মানে হলো একই নামের মেথড একবার লিখে তাকে ভিন্ন ভিন্ন ক্লাস ভিন্ন ভিন্ন কাজে ব্যবহার করা। বড় প্রোজেক্টে polymorphism অনেক বেশি হেল্পফুল হয়। 

৩/ Abstraction মানে হলো অপ্রোজনীয় জটিলতা এড়িয়ে কোডকে simple রাখা। মানে কোডের ভিতরের লজিককে না দেখিয়ে শুধুমাত্র তার ফাংশানালিটির দিকে ফোকাস করা।

interface CoffeeMachine {
    brewCoffee(): void;
}

class PremiumCoffeeMaker implements CoffeeMachine {
    private boilWater() { console.log("Boiling water..."); }  
    brewCoffee() {
        this.boilWater();
        console.log("Coffee is ready!");
    }
}

৪/ Encapsulation: যখনা আমরা কোনো data কে safety এর জন্য lock করে রাখি তখন তাকে encapsulation বলে। সাধারনভবে class এর property public থেকে কিন্তু যখন আমরা কোনো property বা method কে secure রাখতে চাই তখন private keyword use করা তাকে encapsulation করি।

class Animal{
    name:string;
    private price:number;

    constuctor(name:string, price:number){
        this.name=name;
        this.price=price;
    }
}

এখানে price কে Animal class এর বাইরে থেকে access করা যাবে না। 

OOP এর এই চার পিলার ব্যবহার করে আমরা সহজেই বড় বড় প্রোজেক্টকে মেইনটেইন করতে পারি। 