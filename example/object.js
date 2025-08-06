//객체 리터럴
let dic = {
    boy : "소년",
    girl : "소녀",
    friend : "친구"
};

console.log(dic.boy);
console.log(dic.girl);
console.log(dic.friend);

//프로퍼티 추가
dic.apple='사과';
dic.ten = 10;
console.log(dic.apple);
console.log(dic.ten);

//프로퍼티 삭제
delete dic.girl;
console.log(dic.boy);
console.log(dic.girl);
console.log(dic.friend);
console.log("---------------------------");


console.log("[요구사항 1]");
const book = {
    title : '아몰랑',
    page : 784,
    price : 43000
}

book.author = "왕찬웅";

console.log(book.title);
console.log(book.author);
console.log(book.page);
console.log(book.price);
console.log("-----------------------------------");

//프로퍼티 수정
let obj1 = {
    present : "선물"
};

console.log(obj1.present);
obj1.present = "현재";
console.log(obj1.present);

//객체 상수 프로퍼티 수정
const obj2 = {
    present : "현재",
};

console.log(obj2.present);
obj2.present="선물";
console.log(obj2.present);
console.log("------------------------");

//객체 상수 변경(실행결과? 오류발생)
/*const obj3 = {
    present : "현재",
};

obj3 = { };
console.log(obj3.present); 
obj3.present = "선물";
console.log(obj3.present);
*/

const musician = {
    play : function(instrument) {
        return `${instrument}를 연주한다.`;
    }
};

//메소드 축약형
/*const musician = {
     play(instrument) {
         return `${instrument}을(를) 연주한다.`;
     }
 }
*/

console.log(musician.play("피아노"));
console.log(musician.play("기타"));
console.log('----------------------------\n');

console.log("[요구사항 2]");

const memberData = {
        memberAge : 20,
        memberName : "홍길동",
        print() {
            console.log(`${this.memberAge}세인 ${this.memberName}님을 소개합니다.`);
        }    
};

memberData.print();
console.log("---------------------------");

//대괄호 표기법
console.log(dic['boy']);
console.log(dic['friend']);
console.log("---------------------------");

let idx = 0;
let code = {
    ['index' + idx++] : idx,
    ['index' + idx++] : idx,
    ['index' + idx++] : idx
};
console.log(code.index0);
console.log(code.index1);
console.log(code.index2);
console.log("----------------------------------");

// 단축 프로퍼티 적용 키명 = 밸류명 일때 가능
let id = "javauser";
let pwd = "java1234";

let userLogin = {id, pwd};
// let userLogin = {
//      id : id, 
//      pwd : pwd,
// }

console.log(userLogin.id);
console.log(userLogin.pwd);
console.log("--------------------------");

let course = "백엔드 개발 심화";
let subject = "Spring Boot";

const training = {course, subject};

console.log(`${training.course} 과정의 과목은 ${training.subject}입니다.`);
console.log("--------------------------------");


//for...in
let user = {
    id : "nodeuser",
    pw : "node1234",
    name : "홍길동",
    mobile : "010-8934-XXXX",
    country : "대한민국"
}

for (let info in user) {
    console.log(`${info} : ${user[info]}`);
}
console.log("---------------------------------");

const example = [
    { course : "프론트엔드 입문 과정", subject : "HTML과 CSS 기초"},
    { course : "백엔드 개발 심화", subject : "Node.js 실무"},
    { course : "앱 개발 종합반", subject : "React 실습"}
];

for (const training of example) {
    console.log(`${training.course}의 과목은 ${training.subject}입니다.`);
}
console.log("------------------------");

// 클래스 선언문
class Coffee1 {
    constructor() {
        this.name = "아메리카노";
    }
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
    display() {
        console.log(this.name);
    }
}

let coffee1 = new Coffee1();
console.log(coffee1.name);
coffee1.setName("카페라떼");
console.log(coffee1.getName());
coffee1.display();
console.log("------------------------");

const Coffee = class {
    constructor(name) {
        this._name = name;
    }
    get name() {
        console.log("call getter");
        return this._name;
    }
    set name(name) {
        console.log("call setter");
        this._name = name;
    }
    display() {
        console.log(this._name);
    }
}

let coffee = new Coffee("에스프레소");
console.log(coffee.name);
coffee.name = "카라멜마끼아또";
console.log(coffee.name);
coffee.display();
console.log("---------------------");

console.log("[요구사항 3]");
class Movie {
    constructor(title, genre) {
        this._title = title;
        this._genre = genre;
    }
    get title() {
        return this._title;
    }
    set title(title) {
        this._title = title;
    }
    get genre() {
        return this._genre;
    }
    set genre(genre) {
        this._genre = genre;
    }
    display() {
        console.log(
            `
영화 제목 : ${this._title}
영화 장르 : ${this._genre}
`);
    }
}

const movie = new Movie("아저씨", '느와르');
movie.display();
console.log(movie.title);