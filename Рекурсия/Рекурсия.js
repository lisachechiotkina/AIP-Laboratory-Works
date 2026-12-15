// Лабораторная работа № 12. Рекурсия

// Пример с параметром — задание № 1
{
    function printElements(arr, index = 0) {
        if (index < arr.length) {
            console.log(arr[index]);
            printElements(arr, index + 1);
        }
    }

    printElements([1, 2, 3, 4, 5]); // 1, 2, 3, 4, 5
}

// Сумма элементов массива при рекурсии — задание № 1
{
    function sumSquares(arr, index = 0) {
        if (index === arr.length) {
            return 0;
        }

        return arr[index] ** 2 + sumSquares(arr, index + 1);
    }

    console.log(sumSquares([1, 2, 3, 4, 5])); // 55
}

// Многомерные структуры — задание № 1
{
    function printValues(obj) {
        for (let value of Object.values(obj)) {
            if (value !== null && typeof value === 'object') {
                printValues(value);
            } else {
                console.log(value);
            }
        }
    }

    let obj = {
        a: 1,
        b: { c: 2, d: 3, e: 4 },
        f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } }
    };

    printValues(obj); 
}

// Многомерные структуры — задание № 2
{
    function flatten(arr) {
        let result = [];

        for (let elem of arr) {
            if (Array.isArray(elem)) {
                result = result.concat(flatten(elem));
            } else {
                result.push(elem);
            }
        }

        return result;
    }

    console.log(flatten([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]));
   
}

// Сумма элементов массива — задание № 1
{
    function sumValues(obj) {
        let sum = 0;

        for (let value of Object.values(obj)) {
            if (typeof value === 'number') {
                sum += value;
            } else if (value !== null && typeof value === 'object') {
                sum += sumValues(value);
            }
        }

        return sum;
    }

    let obj = {
        a: 1,
        b: { c: 2, d: 3, e: 4 },
        f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } }
    };

    console.log(sumValues(obj)); 
}

// Сумма элементов массива — задание № 2
{
    function joinStrings(arr) {
        let result = '';

        for (let elem of arr) {
            if (Array.isArray(elem)) {
                result += joinStrings(elem);
            } else {
                result += elem;
            }
        }

        return result;
    }

    console.log(joinStrings(['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]]));
    
}

// Манипуляции со структурами — задание № 1
{
    function squareElements(arr) {
        for (let i = 0; i < arr.length; i++) {
            if (Array.isArray(arr[i])) {
                squareElements(arr[i]);
            } else if (typeof arr[i] === 'number') {
                arr[i] = arr[i] ** 2;
            }
        }
    }

    let arr = [1, [2, 7, 8], [3, 4], [5, [6, 7]]];
    squareElements(arr);
    console.log(arr); 
}
