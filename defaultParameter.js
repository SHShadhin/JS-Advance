// use of default parameter

function sum(num1, num2) {
  const result = num1 + num2;
  console.log(result);
}

sum(10, 20);

function sum2(num1, num2) {
  const result = num1 + num2;
  console.log(result); // NaN asbe. cz second parameter is missing. tai otar value undefined thakbe. r undefined er sathe kono number +,-,*,/ jai kori na kno NaN asbe.
}

sum2(10);

// Solution

function sum3 (num3=0, num4=0) {
  const result = num3 + num4;
  console.log(result);// 20 asbe cz eikhane second parameter a argument na pathanor jonno parameter er default value 0 dhore neya hoise.
}

sum3(20);