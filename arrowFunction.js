// normal fucntion
// type-1
// function sum(num1, num2) {
//   return num1 + num2;
// }
// const result = sum(10, 20)
// console.log(result)


// type-2
// const result = function sum2(num1, num2) {
//   return num1 + num2;
// }
// console.log(result(10,20))



// Arrow => function
// type-1 => jodi 1 line er kaj hoy like = (+,-,*,/) er sum;
// const sum=(num1,num2)=> num1+num2;

const sum = (num1, num2) => num1 + num2
// console.log(sum(10, 20))


// type-2 jodi multi line er kaj hoy
// const sum=(num1,num2)=> { };

const sum2 = (num3, num4) => {
  return num3 + num4;
}
// console.log(sum2(20,30))






// Difference between normal function and Arrow function
// 1. Normal function a arguments check kora jai ba pawa jai but Arrow function er khetre arguments pawa jai na.

function sum3(num1, num2) {
  console.log(arguments)
  return num1 + num2
}
// console.log(sum3(10, 20));

const sum4 = (num1, num2) => {
  console.log(arguments)
  return num1 + num2;
}
// console.log(sum4(20, 30));


//============ Write multipe ways of arrow function ============

// type-1 using empty parenthesis
const arrow = () => console.log('Arrow Function');
arrow();


// type-2 using without parenthesis
const square = y => y * y;
console.log(square(5));

// or 
const square2 = x => {
  return x * x;
}
console.log(square2(7))



// type-3  using multi parameter
const result = (num1, num2) => {
  return num1 + num2;
}
console.log(result(30, 70));



// for example
// normal function
document.getElementById('title').addEventListener('click', function (event) {
  event.target.style.color = 'red'
})

// arrow function
document.getElementById('title').addEventListener('click', (event)=>{
  event.target.style.color = 'green'
})