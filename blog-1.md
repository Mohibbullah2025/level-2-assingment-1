1/ Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.


আমারে Typescript ব্যবহার করি আমাদের প্রোজক্টের এরর গুলো রানটাইমের আগেই ধরার জন্য। কিন্তু আমরা যখন any type ব্যবহার করি তখন Typescript আর type check করে না। ফলে any use করলে আমরা code run এর আগে তার error ধরতে পারি না।  যেমনঃ 

const name:any = "Al Helal";
name.toFixed(2);

এই code এ variable name লিখার সময় কোনো error দিবে না। যদিও এখানে toFixed একটা number method তবুও any type ব্যবহার করার ফলে typescript runtime আর আগে এই error টা ধরতে পারবে না। তাই  any কে বলা হয় type safety hole.

upredicatable data এর জন্য এই type safety hole থেকে বাঁচার জন্য আমার any ব্যবহার না করে unknown ব্যবহার করবো। কারন unkonwn সরাসরি কোনো type বলে না দিলেও যখন কোনো unknown type এর variable বা method ব্যবহার করতে চাই তখন আগে type যাচাই করা লাগে। ফলে কোনো error হলে runtime এই ধরা পরে। এই জন্য unknown any এর থেকে safer choice. 

এই any এবং unknown type এর জন্য সব থেকে বেস্ট সমাধান হলো type narrowing. 
type narrowing মানে হলো একটি অনিশ্চিত টাইপ থেকে সুনির্দিষ্ট টাইপে পৌঁছানো। 
আর এইটা করা যাই বেশ কিছু উপায়ে। যেমনঃ 

Type Gurads: typeof use করে আমরা কোনো variable এর type জানতে পারি। instanceof ও আমরা ব্যবহার করি class এর জন্য।

Equality Check: double equal use করে আমরা যেমন value check করতে পারি তেমনই triple equal use করে আমরা value এর সাথে সাথে type ও চেক করতে পারি।

তাই একজন প্রোফেশনাল ডেভেলপার হিসাবে কখনো any ব্যবহার না করে unknown এবং type narrowing ব্যবহার করা উচিত। 

unknown এবং type narrowing এর উদাহারন।

function processData(data:unknown){
    if(typeof data ==="string"){
        return "type of data is string";
    }
    else{
        return "type of data is not string"
    }
}
