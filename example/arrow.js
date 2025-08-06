function sum1(num1, num2) {
    return num1 + num2;
}
console.log(sum1(5, 4));

const sum2 = function(num1, num2) {
    return num1 + num2;
};
console.log(sum2(4, 7));

const sum3 = (num1, num2) => {
    return num1 + num2;
}
console.log(sum3(1, 5));
console.log("----------------------------------");

// const fn = function(){
//     return "자바스크립트";
// };
const fn = function(){
    return "자바스크립트";
}
console.log("fn()", fn());

const afn = () => {
    return "자바스크립트";
}
console.log("afn()", fn());
console.log("------------------------------------");

//화살표 함수는 매개변수가 하나일 때 - 괄호()를 생략할 수 있다.
const fn1 = function(value) {
    return 100 + value;
};
console.log("fn1(10)", fn1(10));

const afn1 = (value) => {
 return 100 + value;
}
console.log("afn1(10)", afn1(10));

const afn2 = value => 100 + value;
console.log("afn2(50)", afn2(50));
console.log("------------------------------------");
 
const fn3 = function(number1, number2) {
    return number1 * number2;
}
console.log("fn3(3, 5)", fn3(3, 5));


const afn3 = (number1, number2) => number1 * number2;
console.log(afn3(5, 6));
