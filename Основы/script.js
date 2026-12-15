"use strict";

// Задание: комментарии
// Это однострочный комментарий
alert('Это мой первый внешний скрипт!');

/*
	Это многострочный комментарий
	Он может занимать несколько строк
*/

// Задание: переменная num
let num = 123;
alert(num);

// Задание: несколько переменных — способ 1 (let для каждой)
let a1 = 1;
let b1 = 2;
let c1 = 3;
alert(a1);
alert(b1);
alert(c1);

// Задание: несколько переменных — способ 2 (let один раз, через запятую)
let a2 = 10, b2 = 20, c2 = 30;
alert(a2);
alert(b2);
alert(c2);

// Задание: несколько переменных — способ 3 (объявить, потом присвоить)
let d, e, f;
d = 100;
e = 200;
f = 300;
alert(d);
alert(e);
alert(f);

// Задание: изменение значения переменной
let a = 10;
alert(a);

a = 20;
alert(a);

// Задание: сумма чисел
let aSum = 1 + 2 + 3;
alert(aSum);

// Задание: сумма, разность, произведение, частное
let g = 10;
let h = 2;
alert(g + h);
alert(g - h);
alert(g * h);
alert(g / h);

// Задание: сумма в переменную result
let i = 10;
let j = 5;
let result2 = i + j;
alert(result2);

// Задание: сумма трёх переменных
let a3 = 1;
let b3 = 2;
let c3 = 3;
alert(a3 + b3 + c3);

// Задание: отнять, потом сложить
let a4 = 10;
let b4 = 5;
let c4 = a4 - b4;
let d4 = 7;
let result4 = c4 + d4;
alert(result4);

// Задание: дроби
let fraA = 1.5;
let fraB = 0.75;
alert(fraA + fraB);

// Задание: отрицательное число
let negA = -100;
alert(negA);

// Задание: обратный знак
let negB = 50;
alert(-negB);

// Задание: остаток от деления
let modA = 13;
let modB = 5;
alert(modA % modB);

// Задание: возведение в степень
alert(2 ** 10);

// Задание: строки
let firstName = 'Анифе';
let lastName = 'Мамутова';
alert(firstName);
alert(lastName);

// Задание: строка '!!!'
let str1 = '!!!';
alert(str1);

// Задание: 'javascript'
let str2 = 'java';
let str3 = 'script';
alert(str2 + str3);

// Задание: 'hello world'
let str4 = 'hello';
let str5 = 'world';
alert(str4 + ' ' + str5);

// Задание: длина строки
let myString = 'Привет!';
alert(myString.length);

// Задание: шаблонные строки
let txtStr1 = 'xxx';
let txtStr2 = 'yyy';
let txtResult = `aaa ${txtStr1} bbb ${txtStr2} ccc`;
alert(txtResult);

// Задание: многострочность
let multiStr = `a
b
c`;
alert(multiStr);

// Задание: undefined
let emptyVar;
alert(emptyVar);

// Задание: null
let nullVar = null;
alert(nullVar);

// Задание: true
let ac = true;
alert(ac);

// Задание: false
let b = false;
alert(b);

// Задание: NaN
let strk1 = 'abc';
let strk2 = 'def';
let res = strk1 * strk2;
alert(res);

// Задание: Infinity
let resu = 10 / 0;
alert(resu);

// Задание: -Infinity
let resul = -10 / 0;
alert(resul);

// Задание: вывод переменной в консоль
let av = 123;
console.log(av);

// Задание: вывод трех переменных в консоль
let ab = 1;
let bc = 2;
let cd = 3;
console.log(ab, bc, cd);

// Задание: вывод разных типов данных в консоль
console.log(123);
console.log('abc');
console.log(true);
console.log(null);
console.log(undefined);

// Задание: ошибка в консоли
alert(eee);

// Задание: вычисление длины окружности через константу
const PI = 3.14;
let radius = 5;
let length = 2 * PI * radius;
alert(length);

// Задание: сложение строк как чисел
let as = '10';
let bs = '20';
alert(Number(as) + Number(bs));

// Задание: сумма целых пикселей
let af = '5px';
let bf = '6px';
alert(parseInt(af) + parseInt(bf));

// Задание: сумма дробных пикселей
let ag = '5.5px';
let bg = '6.25px';
alert(parseFloat(ag) + parseFloat(bg));

// Задание: сумма пикселей с добавлением 'px'
let ah = '5.5px';
let bh = '6.25px';
let sum = parseFloat(ah) + parseFloat(bh);
alert(sum + 'px');

// Задание: сложение чисел как строк
let num1 = 1;
let num2 = 2;
alert(String(num1) + String(num2));

// Задание: количество цифр в числе
let nume = 12345;
let str = String(nume);
alert(str.length);

// Задание: сумма количества цифр двух чисел
let numb1 = 123;
let numb2 = 4567;
let stro1 = String(numb1);
let stro2 = String(numb2);
alert(stro1.length + stro2.length);

// Задание: вывод символов 'a', 'c', 'e'
let strok = 'abcde';
alert(strok[0]);
alert(strok[2]);
alert(strok[4]);

// Задание: запись символов в обратном порядке
let stroka = 'abcde';
let newStr = stroka[4] + stroka[3] + stroka[2] + stroka[1] + stroka[0];
alert(newStr);

// Задание: вывод символа по его номеру
let strik = 'abcde';
let numik = 2;
alert(strik[numik]);

// Задание: вывод последнего символа
let strr = 'abcde';
alert(str[strr.length - 1]);

// Задание: вывод предпоследнего символа
let strd = 'abcde';
alert(strd[strd.length - 2]);

// Задание: вывод предпредпоследнего символа
let strs = 'abcde';
alert(strs[strs.length - 3]);

// Задание: сумма цифр строки
let strg = '12345';
let suma = Number(strg[0]) + Number(strg[1]) + Number(strg[2]) + Number(strg[3]) + Number(strg[4]);
alert(suma);

// Задание: сумма цифр числа
let nu = 12345;
let st = String(nu);
let su = Number(st[0]) + Number(st[1]) + Number(st[2]) + Number(st[3]) + Number(st[4]);
alert(su);

// Задание: произведение цифр числа
let numr = 12345;
let strt = String(numr);
let prod = Number(strt[0]) * Number(strt[1]) * Number(strt[2]) * Number(strt[3]) * Number(strt[4]);
alert(prod);

// Задание: перестановка цифр числа в обратном порядке
let numv = 12345;
let strv = String(numv);
let reverse = strv[4] + strv[3] + strv[2] + strv[1] + strv[0];
alert(reverse);

// Задание: сокращенные операции
let numn = 47;
numn += 7;
numn -= 18;
numn *= 10;
numn /= 15;
alert(numn);

// Задание: инкремент и декремент
let numx = 10;
numx++;
numx++;
numx--;
alert(numx);

// Задание: результат операции 0.1 * 0.2
alert(0.1 * 0.2);

// Задание: результат операции 0.3 - 0.1
alert(0.3 - 0.1);

// Задание: ввод возраста через prompt
let age = prompt('Ваш возраст?');
alert(age);

// Задание: суммирование чисел из prompt
let numt1= Number(prompt('Введите первое число'));
let numt2 = Number(prompt('Введите второе число'));
alert(numt1 + numt2);

// Задание: площадь квадрата через prompt
let side = Number(prompt('Введите сторону квадрата'));
let area = side * side;
alert(area);

// Задание: периметр прямоугольника через prompt
let side1 = Number(prompt('Введите первую сторону прямоугольника'));
let side2 = Number(prompt('Введите вторую сторону прямоугольника'));
let perimeter = 2 * (side1 + side2);
alert(perimeter);

// Задание: вывод текста в браузер
document.write('Какой-нибудь текст');

// Задание: вывод курсивного текста в браузер
document.write('<i>Курсивный текст</i>');

// Задание: вывод переменной курсивом в браузер
let strq = 'text';
document.write('<i>' + strq + '</i>');

// Задание: вывод столбца чисел от 1 до 5
document.write('1<br>2<br>3<br>4<br>5');

// Задание: поиск ошибки в сумме чисел
let numy1 = 1;
let numy2 = 2;
console.log('сумма: ' + (numy1 + numy2));

// Задание: поиск ошибки в сумме чисел
let o = 1;
let p = 2;
console.log(o + p);

// Задание: поиск ошибки в сумме цифр числа
let nup = '123';
let sup = Number(nup[0]) + Number(nup[1]) + Number(nup[2]);
console.log(sup);

// Задание: поиск ошибки в выводе первой цифры числа
let nuo = 123;
let sto = String(nuo);
console.log(sto[0]);

// Задание: поиск ошибки в выводе числа 1
let u = 0;
console.log(++u);

// Задание: поиск ошибки в выводе количества цифр
let nuw = 123;
let stw = String(nuw);
console.log(stw.length);

// Задание: поиск ошибки в выводе количества цифр
let nua = 123;
let sta = String(nua);
console.log(sta.length);

// Задание: поиск ошибки в сумме чисел
let x = '123';
let z = '456';
let s = Number(x) + Number(z);
console.log(s);

// Задание: количество секунд в сутках
let secInMin = 60;
let minInHour = 60;
let hourInDay = 24;
let secInDay = secInMin * minInHour * hourInDay;
console.log(secInDay);

// Задание: количество секунд в 30 сутках
let secInDay2 = 60 * 60 * 24;
let secIn30Days = secInDay2 * 30;
console.log(secIn30Days);

// Задание: количество секунд в году
let secInYear = 60 * 60 * 24 * 365;
console.log(secInYear);

// Задание: количество минут в сутках
let minInDay = 60 * 24;
console.log(minInDay);

// Задание: количество минут в году
let minInYear = 60 * 24 * 365;
console.log(minInYear);

// Задание: количество байт в мегабайте
let bytesInMegabyte = 1024 * 1024;
console.log(bytesInMegabyte);

// Задание: площадь круга по радиусу
let r = 5;
let s2 = Math.PI * r * r;
console.log(s2);

// Задание: площадь квадрата
let an = 5;
let s3 = an * an;
console.log(s3);

// Задание: перевод из Цельсия в Фаренгейт
let tc = 25;
let tf = (tc * 9 / 5) + 32;
console.log(tf);

// Задание: перевод из Фаренгейта в Цельсий
let tf2 = 77;
let tc2 = (tf2 - 32) * 5 / 9;
console.log(tc2);