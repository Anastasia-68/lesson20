console.log('#3. JavaScript homework example file')

/*
 * #1
 *
 * Створіть об'єкт userObj, що описує людину.
 *
 * Наступні поля обов'язкові:
 * firstName - будь-яке ім'я, рядок
 * lastName - будь-яке прізвище, рядок
 * age - будь-який вік, число
 */

var userObj = {
  age: 38,
  firstName:'Adam',
  lastName: 'Dae',
  fullName() {
    return `${userObj.firstName} ${userObj.lastName}`
  }
}

console.log(userObj)

/*
 * #2
 *
 * Для об'єкта з п.1 створіть метод fullName(), що повертає коректне повне ім'я, яке є конкатенацією firstName та lastName через пробіл.

 * Наприклад:
 * userObj.firstName ← 'John'
 * userObj.lastName  ← 'Smith'
 * userObj.fullName() → 'John Smith'.
 */

// ! Або одразу створюємо метод в об'єкті userObj, або додамо до об'єкту пізніше.
// userObj.fullName = function () {
//   return `${userObj.firstName} ${userObj.lastName}`
// }
var userObj = {
  firstName: 'Adam',
  lastName: 'Dae',
  age: 38,
  fullName() {
    return `${this.firstName} ${this.lastName}`
  }
};

console.log(userObj.fullName()); 


/*
 * #3
 *
 * Функція defUpperStr('My text') повертає текст, перетворений у верхній регістр, тобто: defUpperStr('My text') → 'MY TEXT'.
 *
 * Якщо функція викликається без параметра defUpperStr(), вона не повинна повертати undefined, у цьому випадку потрібно повернути рядок тексту за замовчуванням у верхньому регістрі, тобто defUpperStr() → 'DEFAULT TEXT'.
 *
 * При виконанні завдання не використовуйте оператор if, потрібен розв'язок із логічним оператором ||.
 */

function defUpperStr(text) {
  return (text || "default text").toUpperCase();
}

console.log(defUpperStr("My text")); //  "MY TEXT"
console.log(defUpperStr());          //  "DEFAULT TEXT"

/*
 * #4
 *
 * Створіть функцію evenFn(n), яка приймає параметром число - кількість ітерацій циклу, тобто for 0..n.
 * Функція повинна повернути масив, що складається тільки з парних значень, які генеруються в циклі.
 *
 * Причому:
 * 0 не повинен потрапляти до результуючого масиву,
 * цикл має працювати до n включно,
 * дозволено тільки оператор for.
 *
 * Наприклад:
 * evenFn(10) → [2, 4, 6, 8, 10]
 * evenFn(15) → [2, 4, 6, 8, 10, 12, 14]
 * evenFn(20) → [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
 */
function evenFn(n) {
  const res = [];
  for (let i = 2; i <= n; i += 2) {
    res.push(i);
  }
  return res;
}
/*
 * #5
 *
 * Створіть функцію weekFn(n), яка приймає номер дня тижня, а повертає його назву.
 * Якщо вводиться рядок, будь-яке дробове число або число поза діапазоном 1...7 - функція повинна повернути null.
 *
 * Наприклад:
 * 1   → 'Понедельник'
 * 2   → 'Вторник'
 * ...
 * 7   → 'Воскресенье'
 * 9   → null
 * 1.5 → null
 * '2' → null
 * У реалізації функції обов'язково мають бути використані оператори switch / case / default.
 */
function weekFn(n) {
  // Проверяем, что n это целое число и в диапазоне 1...7
  if (typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > 7) {
    return null;
  }

  let day;
  switch (n) {
    case 1:
      day = "Понедельник";
      break;
    case 2:
      day = "Вторник";
      break;
    case 3:
      day = "Среда";
      break;
    case 4:
      day = "Четверг";
      break;
    case 5:
      day = "Пятница";
      break;
    case 6:
      day = "Суббота";
      break;
    case 7:
      day = "Воскресенье";
      break;
    default:
      day = null;
  }

  return day;
}
/*
 * #6
 *
 * створіть функцію ageClassification(n), яка буде як параметр приймати будь-які числа і повертатиме рядок згідно з такими умовами, n:
 * менше 0   - null (зверніть увагу, що це саме null, а не рядок)
 * 0..24     - 'Детство'
 * 24+...44  - 'Молодость'
 * 44+..65   - 'Зрелость'
 * 65+..75   - 'Старость'
 * 75+..90   - 'Долголетие'
 * 90+..122  - 'Рекорд'
 * понад 122 - null (зверніть увагу, що це саме null, а не рядок)
 *
 * При виконанні завдання допускається використовувати тільки тернарний оператор ?.
 * Використання операторів if, switch - заборонено.
 */
 
function ageClassification(n) {
  return n < 0 ? null
       : n <= 24 ? 'Детство'
       : n <= 44 ? 'Молодость'
       : n <= 65 ? 'Зрелость'
       : n <= 75 ? 'Старость'
       : n <= 90 ? 'Долголетие'
       : n <= 122 ? 'Рекорд'
       : null;
}

/*
 * #7
 *
 * Створіть функцію oddFn(n), яка приймає параметром число - кількість ітерацій циклу.
 * Функція повинна повернути масив, що складається тільки з непарних значень, які генеруються в циклі.
 *
 * Причому:
 * 0 не повинен потрапляти в результуючий масив,
 * цикл має працювати до n включно,
 * дозволено тільки оператор while.
 *
 * Наприклад:
 * oddFn(10) → [1, 3, 5, 7, 9]
 * oddFn(15) → [1, 3, 5, 7, 9, 11, 13, 15]
 * oddFn(20) → [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
 */

function oddFn(n) {
  let res = [];
  let i = 1; 
  while (i <= n) {
    res.push(i);   
    i += 2;        
  }
  return res;
}

/*
 * #8
 *
 * Створіть основну функцію mainFunc(a, b, callback), яка приймає три параметри:
 * a - число,
 * b - число,
 * callback - функція зворотнього виклику, що обробляє параметри a і b.
 *
 * Реалізуйте перевірку: якщо третім параметром передається не функція, потрібно повернути false.
 */

function mainFunc(a, b, cb) {
  if (cb && typeof cb === 'function') return cb(a, b)

  return false
}

/*
 * Реалізуйте callback функції (cbRandom, cbPow, cbAdd) до основної функції (mainFunc), що повертатимуть відповідні результати обчислень.
 * Використовуйте Math для піднесення до ступеня (Math.pow) та генерації випадкових чисел (Math.floor, Math.random).
 */

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function cbPow(num, pow) {
  return Math.pow(num, pow)
}
function cbAdd(a, b) {
  return a + b
}

/*
 * mainFunc() повинна повертати результат роботи переданої їй поворотної функції, наприклад:
 * mainFunc(2, 5, cbRandom) → випадково від 2 до 5 включно
 * mainFunc(10, 30, cbRandom) → випадково 10..30 включно
 * mainFunc(2, 5, cbPow) → 32
 * mainFunc(2, 5, cbAdd) → 7
 * mainFunc(2, 5, 'not a func') → false
 */

console.log(mainFunc(2, 5, cbRandom))   
console.log(mainFunc(2, 5, cbPow))  
console.log(mainFunc(2, 5, cbAdd))  
console.log(mainFunc(2, 5, 'not a func'))  

export { userObj, defUpperStr, evenFn, weekFn, ageClassification, oddFn, mainFunc, cbRandom, cbPow, cbAdd }
