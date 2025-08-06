console.log("비구조화 할당 이전");
const week1 = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
//배열: const array = []; 객체 리터럴 : const obj = {};
const mon = week1[0];
const tue = week1[1];
const wed = week1[2];
console.log(mon);
console.log(tue);
console.log(wed);
//console.log(`${mon} ${tue} ${wed}`);

const user1 = {
    userId : 'javauser',
    userPwd : 'java1234',
    userName : '홍길동',
    userAge : 30
};

const userId = user1.userId;
const userPwd = user1.userPwd;
const userName = user1.userName;
const userAge = user1.userAge;

console.log(userId);
console.log(userPwd);
console.log(userName);
console.log(userAge);
console.log("------------------------");

/*
비구조화 할당 (구조 분해 할당)이란, 객체의 속성 또는 배열의 값을 분해하여 그
값을 변수에 각각 할당하여 사용하는 표현식으로 구조 분해 할당이라고도 한다.
*/

/*const color = ['red', 'green', 'blue'];
let r = color[0];
let g = color[1];
let b = color[2];*/
console.log(`비구조화 할당(구조 분해 할당)`);
const color = ['red', 'green', 'blue'];
const [r, g, b] = color;
//배열을 구조 분해하면, 저장된 요솟값을 변수 선언과 동시에 순서대로 할당한다.
console.log(r);
console.log(g);
console.log(b);
console.log("--------------------------");

const array = [1,2,3];
const [one, two, three] = array;
console.log(`${one} ${two} ${three}`);

//변수 값 변경
const color1 = ['red', 'green', 'blue'];
let [r1, g1, b1] = color1;
[b1, g1, r1] = [r1, g1, b1];
console.log(r1);
console.log(g1);
console.log(b1);
console.log("----------------------------");

//더 간결하게
const [b2, g2, r2] = ['red', 'green', 'blue'];
console.log(r2);
console.log(g2);
console.log(b2);
console.log("-----------------------------");

//기본값 할당
const [j1, js1, c1 = 'C언어'] = ['java', 'javascript'];
console.log(j1);
console.log(js1);
console.log(c1);
console.log("-----------------------------------");

const [c2,,py2,re2] = ['C#', 'javascript', 'python', 'react'];
console.log(c2);
console.log(py2);
console.log(re2);
console.log("------------------------------");

console.log("[요구사항 1]");
const [a, s, p] = ['apple', 'strawberry', 'pear'];
console.log(a);
console.log(s);
console.log(p);
console.log(`${a} ${s} ${p}`);

/* rest 문법 (= rest 연산자)
형태 : ...변수명
정의 : 비구조화 할당 시, 남은 값들을 하나의 배열 (또는 객체)로 모아서 저장
배열이나 객체를 비구조화 할당할 때 남는 값을 처리.

다음과 같이 배열을 비구조화 할당할 때 rest 문법으로 나머지 값을 처리할 수 있다.*/
const [c, j, ...language] = ['C', 'javascript', 'python', 'react', 'C++'];
console.log(c);
console.log(j);
console.log("language 개수 : ", language.length);
/* 
console.log(language[0]);
console.log(language[1]);
console.log(language[2]);
*/
for(lang of language) {
    console.log(lang);
}
console.log("-------------------------------");

//배열의 결합
const array1 = ['html', 'javascript'];
const array2 = ['python', 'react', 'C++'];
const array3 = [array1,array2];
console.log("array1 배열 출력");
for(let i = 0; i < array1.length; i++) {
    console.log(array1[i]);
}
console.log(array1);
console.log("-------------------------------");

console.log("array3 배열 출력");
console.log(array3);
console.log("-------------------------------");

console.log("coffeeNames 배열 출력");
let coffeeNames = ["Americano", "Cappuccino", "Espresso"];
for (let name of coffeeNames) {
    console.log(name);
}
console.log("-------------------------------");

console.log("array3 배열 출력");
//const array3 = [array1, array2];
for(let language of array3) {
    console.log(language);
}
console.log("-------------------------------");

console.log("array4 배열 출력");
//전개 연산자(...)는 배열, 객체, 문자열 등의 반복 가능한 값을 개별 요소로 펼쳐서 사용
//하는 문법
const array4 = [...array1, ...array2];
for(let language of array4) {
    console.log(language);
}
console.log("-------------------------------");

console.log("[요구사항 2]");
const subject = ["컴퓨터공학과", "인문학과", "전기전자공학과", "역사학과"];
for (const sub of subject) {
    console.log(sub);
}
console.log(subject);

const sub = [...subject];
for (let s of sub) {
    console.log(s);
}
console.log(sub);

