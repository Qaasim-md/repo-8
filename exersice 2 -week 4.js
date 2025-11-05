function sum(n){
    if (typeof n !== 'number' || n % 1 !== 0) { return 'Error'; }

    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

console.log(sum(5));   
console.log(sum("5")); 

function factorial(num){
    let answer = 1;
    for(let i = num; i > 0; i--){
        answer *= i;
    }
    return answer;
}


console.log(factorial(4)); 

function funkyMath(a, b, c, d) {
    if (arguments.lenght === 2){
        return a - b;
    } else if (arguments.length === 3){
        return a + b + c;
    } else if (arguments.length === 4){
        return a * b * c * d;
    }
} 
console.log(funkyMath(5,10));          
console.log(funkyMath(1,2,3));         
console.log(funkyMath(8,2,3,5));     

     


let arr = [1, 2 , 33, 45, 6, 44];
let oddArr = [];

for(let i = 0; i < arr.length; i++){
    if(arr[i] % 2 !== 0){
        oddArr.push(arr[i]);
    }
}

oddArr.sort(function(a,b){ return a-b });

console.log(oddArr); 

let me = {
    firstName: "John",
    lastName: "Doe",
    age: 20,
    favouriteColour: "blue",
    dreamCar: "Lamborghini"
};
me.favouriteFood = "pizza";

delete me.age;

console.log(me);