//1
function counter(){
    var count = 0;
    return function increment(){
        count++;
        console.log(count);
    }
}
const counter1 = counter()();


//2
function counter(){
    var count = 0;
    return function increment(){
        count++;
        console.log(count);
    }
}
const counter2 = counter();
counter2();
counter2();

//3
function counter(){
    var count = 0;
    return function increment(){
        count++;
        console.log(count);
    }
}
const counter3 = counter();
const counter4 = counter();
counter3();
counter4();

//4
function counter(){
    var count = 0;
    function increment(){
        count++;
        console.log(count);
    }
    increment();
}
counter();
counter();

