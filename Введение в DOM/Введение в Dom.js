// Лабораторная работа № 17. Введение в DOM

{
    function addTask(title, markup) {
        const section = document.createElement('section');
        const heading = document.createElement('h2');
        heading.textContent = title;
        section.append(heading);
        section.insertAdjacentHTML('beforeend', markup);
        document.querySelector('main').append(section);
        return section;
    }

    function show(task, value) {
        task.querySelector('output').textContent = String(value);
    }

    function sumElements(elements, property) {
        let sum = 0;
        for (const elem of elements) {
            sum += Number(elem[property]);
        }
        return sum;
    }

    function sumDigits(value) {
        let sum = 0;
        for (const digit of value) {
            if (digit >= '0' && digit <= '9') {
                sum += Number(digit);
            }
        }
        return sum;
    }

    function markInput(input, correct) {
        input.classList.toggle('right', correct);
        input.classList.toggle('wrong', !correct);
    }

    // Введение — задание № 1
    // Структура страницы с подключением скрипта приведена в laba17.html.

    // Получение DOM элементов — задание № 1
    // Подраздел «DOM элементы» содержит теорию без заданий.
    {
        const task = addTask('Получение DOM элементов — № 1', '<p id="elem1">1</p><p id="elem2">2</p><p id="elem3">3</p>');
        const first = task.querySelector('#elem1');
        const second = task.querySelector('#elem2');
        const third = task.querySelector('#elem3');
        console.log(first, second, third);
    }

    // Сложные селекторы DOM элемента — задание № 1
    {
        const task = addTask('Сложные селекторы DOM элемента — № 1', '<div id="block"><p>1</p><p>2</p></div>');
        console.log(task.querySelector('#block p'));
    }

    // Сложные селекторы DOM элемента — задание № 2
    {
        const task = addTask('Сложные селекторы DOM элемента — № 2', '<div class="block"><p>1</p><p>2</p></div>');
        console.log(task.querySelector('.block p'));
    }

    // Сложные селекторы DOM элемента — задание № 3
    {
        const task = addTask('Сложные селекторы DOM элемента — № 3', '<p class="www">text</p><p class="www">text</p>');
        console.log(task.querySelector('p.www'));
    }

    // Привязывание обработчиков — задание № 1
    {
        const task = addTask('Привязывание обработчиков — № 1', '<input type="submit" value="Кнопка 1"><input type="submit" value="Кнопка 2"><input type="submit" value="Кнопка 3"><output aria-live="polite"></output>');
        const buttons = task.querySelectorAll('input');
        buttons[0].addEventListener('click', () => show(task, 1));
        buttons[1].addEventListener('click', () => show(task, 2));
        buttons[2].addEventListener('click', () => show(task, 3));
    }

    // Именованные обработчики — задание № 1
    {
        const task = addTask('Именованные обработчики — № 1', '<input type="submit" value="button1"><input type="submit" value="button2">');
        const buttons = task.querySelectorAll('input');
        function func1() {
            console.log(1);
        }
        function func2() {
            console.log(2);
        }
        buttons[0].addEventListener('click', func1);
        buttons[1].addEventListener('click', func2);
    }

    // Один обработчик к элементам — задание № 1
    {
        const task = addTask('Один обработчик к элементам — № 1', '<p>text 1</p><p>text 2</p><p>text 3</p><p>text 4</p><p>text 5</p>');
        function func() {
            console.log('message');
        }
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', func);
        }
    }

    // Обработчики одного события — задание № 1
    {
        const task = addTask('Обработчики одного события — № 1', '<p>text</p>');
        const p = task.querySelector('p');
        function func1() {
            console.log('1');
        }
        function func2() {
            console.log('2');
        }
        function func3() {
            console.log('3');
        }
        p.addEventListener('click', func1);
        p.addEventListener('click', func2);
        p.addEventListener('click', func3);
    }

    // Обработчики разных событий — задание № 1
    {
        const task = addTask('Обработчики разных событий — № 1', '<button>Двойной клик</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('dblclick', () => show(task, 'Двойной клик'));
    }

    // Обработчики разных событий — задание № 2
    {
        const task = addTask('Обработчики разных событий — № 2', '<button>Наведите курсор</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('mouseenter', () => show(task, 'Курсор наведён'));
    }

    // Обработчики разных событий — задание № 3
    {
        const task = addTask('Обработчики разных событий — № 3', '<button>Уберите курсор</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('mouseleave', () => show(task, 'Курсор ушёл'));
    }

    // Обработчики разных событий — задание № 4
    {
        const task = addTask('Обработчики разных событий — № 4', '<button>Наведите и уберите курсор</button><output aria-live="polite"></output>');
        const button = task.querySelector('button');
        button.addEventListener('mouseenter', () => show(task, 'Курсор наведён'));
        button.addEventListener('mouseleave', () => show(task, 'Курсор ушёл'));
    }

    // Текст элемента — задание № 1
    {
        const task = addTask('Текст элемента — № 1', '<p>Текст абзаца</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            console.log(task.querySelector('p').textContent);
        });
    }

    // Текст элемента — задание № 2
    {
        const task = addTask('Текст элемента — № 2', '<p>Старый текст</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = 'Новый текст';
        });
    }

    // Текст элемента — задание № 3
    {
        const task = addTask('Текст элемента — № 3', '<p>2</p><p>3</p><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => {
            show(task, sumElements(task.querySelectorAll('p'), 'textContent'));
        });
    }

    // Текст элемента — задание № 4
    {
        const task = addTask('Текст элемента — № 4', '<p>2</p><p>3</p><p>5</p><div></div><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('div').textContent = sumElements(task.querySelectorAll('p'), 'textContent');
        });
    }

    // Текст элемента — задание № 5
    {
        const task = addTask('Текст элемента — № 5', '<p>1</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const p = task.querySelector('p');
            p.textContent = Number(p.textContent) + 1;
        });
    }

    // Текст элемента — задание № 6
    {
        const task = addTask('Текст элемента — № 6', '<p>Текст</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent += '!';
        });
    }

    // HTML код элемента — задание № 1
    {
        const task = addTask('HTML код элемента — № 1', '<p>Текст с <b>выделением</b></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            console.log(task.querySelector('p').innerHTML);
        });
    }

    // HTML код элемента — задание № 2
    {
        const task = addTask('HTML код элемента — № 2', '<p>Старый текст</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').innerHTML = '<b>Новый текст</b>';
        });
    }

    // Атрибуты тегов как свойства — задание № 1
    {
        const task = addTask('Атрибуты тегов как свойства — № 1', '<input type="email" placeholder="Email"><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => show(task, task.querySelector('input').type));
    }

    // Атрибуты тегов как свойства — задание № 2
    {
        const task = addTask('Атрибуты тегов как свойства — № 2', '<input type="email" placeholder="Email"><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('input').type = 'submit';
        });
    }

    // Атрибуты тегов как свойства — задание № 3
    {
        const task = addTask('Атрибуты тегов как свойства — № 3', '<a href="https://example.com/">Пример</a><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = task.querySelector('a').href;
        });
    }

    // Атрибуты тегов как свойства — задание № 4
    {
        const task = addTask('Атрибуты тегов как свойства — № 4', '<a href="https://example.com/">Пример</a><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const link = task.querySelector('a');
            link.textContent += ' (' + link.href + ')';
        });
    }

    // Атрибуты тегов как свойства — задание № 5
    {
        const task = addTask('Атрибуты тегов как свойства — № 5', '<img src="avatar.png" width="100" alt="Изображение"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = task.querySelector('img').src;
        });
    }

    // Атрибуты тегов как свойства — задание № 6
    {
        const task = addTask('Атрибуты тегов как свойства — № 6', '<img src="avatar.png" width="100" alt="Изображение"><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('img').width = 300;
        });
    }

    // Атрибуты тегов как свойства — задание № 7
    {
        const task = addTask('Атрибуты тегов как свойства — № 7', '<img src="avatar.png" width="50" alt="Изображение"><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const image = task.querySelector('img');
            image.width *= 2;
        });
    }

    // Атрибуты тегов как свойства — задание № 8
    {
        const task = addTask('Атрибуты тегов как свойства — № 8', '<img src="avatar.png" width="100" alt="Изображение"><button>Первая</button><button>Вторая</button>');
        const image = task.querySelector('img');
        const buttons = task.querySelectorAll('button');
        buttons[0].addEventListener('click', () => { image.src = 'avatar.png'; });
        buttons[1].addEventListener('click', () => { image.src = 'second.png'; });
    }

    // Работа с текстовыми полями — задание № 1
    {
        const task = addTask('Работа с текстовыми полями — № 1', '<input><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('input').value = 'Новый текст';
        });
    }

    // Работа с текстовыми полями — задание № 2
    {
        const task = addTask('Работа с текстовыми полями — № 2', '<input placeholder="Текст"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = task.querySelector('input').value;
        });
    }

    // Работа с текстовыми полями — задание № 3
    {
        const task = addTask('Работа с текстовыми полями — № 3', '<input type="number" value="3"><input readonly><button>Проверить</button>');
        const inputs = task.querySelectorAll('input');
        task.querySelector('button').addEventListener('click', () => {
            inputs[1].value = Number(inputs[0].value) ** 2;
        });
    }

    // Работа с текстовыми полями — задание № 4
    {
        const task = addTask('Работа с текстовыми полями — № 4', '<input value="Первое"><input value="Второе"><button>Проверить</button>');
        const [first, second] = task.querySelectorAll('input');
        task.querySelector('button').addEventListener('click', () => {
            const value = first.value;
            first.value = second.value;
            second.value = value;
        });
    }

    // Работа с текстовыми полями — задание № 5
    {
        const task = addTask('Работа с текстовыми полями — № 5', '<input type="number" value="1"><input type="number" value="2"><input type="number" value="3"><input type="number" value="4"><input type="number" value="5"><p></p><button>Проверить</button>');
        const inputs = task.querySelectorAll('input');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = sumElements(inputs, 'value') / inputs.length;
        });
    }

    // Фокус текстовых полей — задание № 1
    {
        const task = addTask('Фокус текстовых полей — № 1', '<input placeholder="Нажмите сюда">');
        const input = task.querySelector('input');
        input.addEventListener('focus', () => { input.value = 1; });
        input.addEventListener('blur', () => { input.value = 2; });
    }

    // Фокус текстовых полей — задание № 2
    {
        const task = addTask('Фокус текстовых полей — № 2', '<input type="number" value="4"><output aria-live="polite"></output>');
        const input = task.querySelector('input');
        input.addEventListener('blur', () => show(task, Number(input.value) ** 2));
    }

    // Фокус текстовых полей — задание № 3
    {
        const task = addTask('Фокус текстовых полей — № 3', '<input value="Исходный текст">');
        const input = task.querySelector('input');
        input.addEventListener('focus', () => { input.value = ''; });
    }

    // Атрибуты-исключения — задание № 1
    {
        const task = addTask('Атрибуты-исключения — № 1', '<div class="content no-gap">Элемент</div><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => show(task, task.querySelector('div').className));
    }

    // Атрибуты-исключения — задание № 2
    {
        const task = addTask('Атрибуты-исключения — № 2', '<div>Элемент</div><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => {
            const div = task.querySelector('div');
            div.className = 'example';
            show(task, div.className);
        });
    }

    // Атрибуты-исключения — задание № 3
    {
        const task = addTask('Атрибуты-исключения — № 3', '<div class="aaa bbb ccc">Элемент</div><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => {
            const classes = task.querySelector('div').className.split(' ');
            console.log(classes);
            show(task, classes.join(', '));
        });
    }

    // Цепочки методов и свойств — задание № 1
    {
        const task = addTask('Цепочки методов и свойств — № 1', '<img src="avatar.png" width="100" alt="Пример">');
        console.log(task.querySelector('img').src);
    }

    // Преимущества и недостатки цепочек — задание № 1
    {
        const task = addTask('Преимущества и недостатки цепочек — № 1', '<img src="avatar.png" width="300" height="500" alt="Пример">');
        // Три одинаковых поиска избыточны. Сохраняем ссылку на изображение.
        const image = task.querySelector('img');
        console.log(image.src, image.width, image.height);
    }

    // Объект this — задание № 1
    {
        const task = addTask('Объект this — № 1', '<input placeholder="Нажмите сюда">');
        const input = task.querySelector('input');
        input.addEventListener('focus', function () { this.value = 1; });
        input.addEventListener('blur', function () { this.value = 2; });
    }

    // Объект this — задание № 2
    {
        const task = addTask('Объект this — № 2', '<input type="button" value="1">');
        task.querySelector('input').addEventListener('click', function () {
            this.value = Number(this.value) + 1;
        });
    }

    // Преимущество this — задание № 1
    {
        const task = addTask('Преимущество this — № 1', '<p>Один</p><p>Два</p><p>Три</p><p>Четыре</p><p>Пять</p>');
        function addMark() {
            this.textContent += '!';
        }
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', addMark);
        }
    }

    // Преимущество this — задание № 2
    {
        const task = addTask('Преимущество this — № 2', '<input type="number" value="2"><input type="number" value="3"><input type="number" value="4">');
        function square() {
            this.value = Number(this.value) ** 2;
        }
        for (const input of task.querySelectorAll('input')) {
            input.addEventListener('blur', square);
        }
    }

    // Получение группы элементов — задание № 1
    {
        const task = addTask('Получение группы элементов — № 1', '<p>Первый</p><p>Второй</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            for (const p of task.querySelectorAll('p')) {
                p.textContent = 'text';
            }
        });
    }

    // Получение группы элементов — задание № 2
    {
        const task = addTask('Получение группы элементов — № 2', '<p>Первый</p><p>Второй</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelectorAll('p').forEach((p, index) => {
                p.textContent += ' ' + (index + 1);
            });
        });
    }

    // Получение группы элементов — задание № 3
    {
        const task = addTask('Получение группы элементов — № 3', '<input type="number" value="2"><input type="number" value="3"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = sumElements(task.querySelectorAll('input'), 'value');
        });
    }

    // Именованные обработчики в цикле — задание № 1
    {
        const task = addTask('Именованные обработчики в цикле — № 1', '<input type="number" value="2"><input type="number" value="3">');
        function func() {
            this.value = Number(this.value) + 1;
        }
        for (const input of task.querySelectorAll('input')) {
            input.addEventListener('blur', func);
        }
    }

    // Именованные обработчики в цикле — задание № 2
    {
        const task = addTask('Именованные обработчики в цикле — № 2', '<p>2</p><p>3</p>');
        function square() {
            this.textContent = Number(this.textContent) ** 2;
        }
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', square);
        }
    }

    // Анонимные обработчики в цикле — задание № 1
    {
        const task = addTask('Анонимные обработчики в цикле — № 1', '<div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>');
        for (const div of task.querySelectorAll('div')) {
            div.addEventListener('click', function () {
                this.textContent++;
            });
        }
    }

    // Отвязывание обработчиков событий — задание № 1
    {
        const task = addTask('Отвязывание обработчиков событий — № 1', '<a href="https://example.com/">Пример</a><button>Проверить</button>');
        const button = task.querySelector('button');
        const link = task.querySelector('a');
        function addHref() {
            link.textContent += ' (' + link.href + ')';
            button.removeEventListener('click', addHref);
        }
        button.addEventListener('click', addHref);
    }

    // Отвязывание обработчиков событий — задание № 2
    {
        const task = addTask('Отвязывание обработчиков событий — № 2', '<input type="button" value="1">');
        function increase() {
            this.value = Number(this.value) + 1;
            if (Number(this.value) === 10) {
                this.removeEventListener('click', increase);
            }
        }
        task.querySelector('input').addEventListener('click', increase);
    }

    // Отвязывание обработчиков в цикле — задание № 1
    {
        const task = addTask('Отвязывание обработчиков в цикле — № 1', '<p>Первый</p><p>Второй</p>');
        function addMark() {
            this.textContent += '!';
            this.removeEventListener('click', addMark);
        }
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', addMark);
        }
    }

    // Отвязывание анонимных обработчиков — задание № 1
    {
        const task = addTask('Отвязывание анонимных обработчиков — № 1', '<ul><li>1</li><li>2</li><li>3</li></ul>');
        for (const li of task.querySelectorAll('li')) {
            li.addEventListener('click', function () {
                this.textContent++;
            });
        }
    }

    // Отвязывание анонимных обработчиков — задание № 2
    {
        const task = addTask('Отвязывание анонимных обработчиков — № 2', '<ul><li>1</li><li>2</li><li>3</li></ul>');
        for (const li of task.querySelectorAll('li')) {
            li.addEventListener('click', function () {
                this.textContent++;
            }, { once: true });
        }
    }

    // Отвязывание анонимных обработчиков — задание № 3
    {
        const task = addTask('Отвязывание анонимных обработчиков — № 3', '<ul><li>8</li><li>9</li><li>10</li></ul>');
        for (const li of task.querySelectorAll('li')) {
            li.addEventListener('click', function () {
                if (Number(this.textContent) < 10) {
                    this.textContent++;
                }
            });
        }
    }

    // Советы по написанию кода — задание № 1
    {
        const task = addTask('Советы по написанию кода — № 1', '<ul><li>2000</li><li>2004</li><li>2021</li><li>2022</li><li>2025</li><li>2031</li></ul><output aria-live="polite"></output>');
        let sum = 0;
        const years = [];
        for (const li of task.querySelectorAll('li')) {
            const text = li.textContent;
            if (sumDigits(text) === 6) {
                years.push(text);
                sum += Number(text);
            }
        }
        show(task, years.join(' + ') + ' = ' + sum);
    }

    // Практика на поиск ошибок — задание № 1
    {
        const task = addTask('Практика на поиск ошибок — № 1', '<p>1</p><p>2</p><p>3</p>');
        // querySelectorAll возвращает все абзацы.
        for (const p of task.querySelectorAll('p')) {
            p.textContent += '!';
        }
    }

    // Практика на поиск ошибок — задание № 2
    {
        const task = addTask('Практика на поиск ошибок — № 2', '<p>1</p><p>2</p><p>3</p>');
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', function () {
                this.textContent = Number(this.textContent) + 1;
            });
        }
    }

    // Практика на поиск ошибок — задание № 3
    {
        const task = addTask('Практика на поиск ошибок — № 3', '<p>text</p><button>Проверить</button>');
        // Используем содержимое абзаца как значение.
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').style.fontWeight = 'bold';
        });
    }

    // Практика на поиск ошибок — задание № 4
    {
        const task = addTask('Практика на поиск ошибок — № 4', '<p>1</p><p>2</p><p>3</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            console.log(sumElements(task.querySelectorAll('p'), 'textContent'));
        });
    }

    // Практика на поиск ошибок — задание № 5
    {
        const task = addTask('Практика на поиск ошибок — № 5', '<p>1</p><p>2</p><p>3</p>');
        // Обычная функция получает текущий элемент в this.
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', function () {
                this.textContent += '!';
            });
        }
    }

    // Практика на поиск ошибок — задание № 6
    {
        const task = addTask('Практика на поиск ошибок — № 6', '<p>text1</p><p>text2</p><p>text3</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            for (const p of task.querySelectorAll('p')) {
                p.style.fontWeight = 'bold';
            }
        });
    }

    // Практика на поиск ошибок — задание № 7
    {
        const task = addTask('Практика на поиск ошибок — № 7', '<p>1</p><p>2</p><p>3</p><button>Проверить</button>');
        // Один обработчик складывает числа из всех абзацев.
        task.querySelector('button').addEventListener('click', () => {
            console.log(sumElements(task.querySelectorAll('p'), 'textContent'));
        });
    }

    // Практика на поиск ошибок — задание № 8
    {
        const task = addTask('Практика на поиск ошибок — № 8', '<input type="number"><input type="number"><input type="number"><button>Проверить</button>');
        // Читаем значения при клике и преобразуем строки в числа.
        task.querySelector('button').addEventListener('click', () => {
            console.log(sumElements(task.querySelectorAll('input'), 'value'));
        });
    }

    // Практика на поиск ошибок — задание № 9
    {
        const task = addTask('Практика на поиск ошибок — № 9', '<input type="number"><input type="number"><input readonly><button>Проверить</button>');
        const [first, second, result] = task.querySelectorAll('input');
        task.querySelector('button').addEventListener('click', () => {
            result.value = Number(first.value) + Number(second.value);
        });
    }

    // Практика на поиск ошибок — задание № 10
    {
        const task = addTask('Практика на поиск ошибок — № 10', '<input type="number"><input type="number"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = sumElements(task.querySelectorAll('input'), 'value');
        });
    }

    // Практика на поиск ошибок — задание № 11
    {
        const task = addTask('Практика на поиск ошибок — № 11', '<input data-text="text1" placeholder="text1"><input data-text="text2" placeholder="text2"><input data-text="text3" placeholder="text3"><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            for (const input of task.querySelectorAll('input')) {
                markInput(input, input.value === input.dataset.text);
            }
        });
    }

    // Практика на поиск ошибок — задание № 12
    {
        const task = addTask('Практика на поиск ошибок — № 12', '<input placeholder="text1"><input placeholder="text2"><input placeholder="text3"><button>Проверить</button>');
        const texts = ['text1', 'text2', 'text3'];
        task.querySelector('button').addEventListener('click', () => {
            task.querySelectorAll('input').forEach((input, index) => {
                markInput(input, input.value === texts[index]);
            });
        });
    }

    // Практика на поиск ошибок — задание № 13
    {
        const task = addTask('Практика на поиск ошибок — № 13', '<input type="number"><input type="number"><input type="number"><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            console.log(sumElements(task.querySelectorAll('input'), 'value'));
        });
    }

    // Практика на поиск ошибок — задание № 14
    {
        const task = addTask('Практика на поиск ошибок — № 14', '<input type="number"><input type="number"><input readonly><button>Проверить</button>');
        const [first, second, result] = task.querySelectorAll('input');
        task.querySelector('button').addEventListener('click', () => {
            result.value = Number(first.value) + Number(second.value);
        });
    }

    // Практика на поиск ошибок — задание № 15
    {
        const task = addTask('Практика на поиск ошибок — № 15', '<input inputmode="numeric" placeholder="Число">');
        task.querySelector('input').addEventListener('blur', function () {
            console.log(sumDigits(this.value));
        });
    }

    // Практикум — задание № 1
    {
        const task = addTask('Практикум — № 1', '<input placeholder="Дополнение"><p>Текст</p>');
        task.querySelector('input').addEventListener('blur', function () {
            task.querySelector('p').textContent += ' ' + this.value;
        });
    }

    // Практикум — задание № 2
    {
        const task = addTask('Практикум — № 2', '<input type="number" value="2"><input type="number" value="3"><input type="number" value="4"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelector('p').textContent = sumElements(task.querySelectorAll('input'), 'value');
        });
    }

    // Практикум — задание № 3
    {
        const task = addTask('Практикум — № 3', '<input inputmode="numeric" placeholder="Число"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            show(task, sumDigits(this.value));
        });
    }

    // Практикум — задание № 4
    {
        const task = addTask('Практикум — № 4', '<input placeholder="2, 4, 6"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            const nums = this.value.split(',').filter(value => value.trim() !== '').map(Number);
            let sum = 0;
            for (const num of nums) {
                sum += num;
            }
            show(task, nums.length && Number.isFinite(sum) ? sum / nums.length : 'Введите числа через запятую');
        });
    }

    // Практикум — задание № 5
    {
        const task = addTask('Практикум — № 5', '<input placeholder="Фамилия Имя Отчество"><input readonly><input readonly><input readonly>');
        const [fullName, surname, name, patronymic] = task.querySelectorAll('input');
        fullName.addEventListener('blur', () => {
            const parts = fullName.value.trim().split(/\s+/);
            surname.value = parts[0] || '';
            name.value = parts[1] || '';
            patronymic.value = parts[2] || '';
        });
    }

    // Практикум — задание № 6
    {
        const task = addTask('Практикум — № 6', '<input placeholder="фамилия имя отчество">');
        task.querySelector('input').addEventListener('blur', function () {
            const words = this.value.trim().split(/\s+/).filter(Boolean);
            this.value = words.map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
        });
    }

    // Практикум — задание № 7
    {
        const task = addTask('Практикум — № 7', '<input placeholder="Текст"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            const words = this.value.trim().split(/\s+/).filter(Boolean);
            show(task, words.length);
        });
    }

    // Практикум — задание № 8
    {
        const task = addTask('Практикум — № 8', '<input placeholder="31.12.2016">');
        task.querySelector('input').addEventListener('blur', function () {
            if (/^\d{2}\.\d{2}\.\d{4}$/.test(this.value)) {
                this.value = this.value.split('.').reverse().join('-');
            }
        });
    }

    // Практикум — задание № 9
    {
        const task = addTask('Практикум — № 9', '<input value="мадам"><button>Проверить</button><output aria-live="polite"></output>');
        task.querySelector('button').addEventListener('click', () => {
            const word = task.querySelector('input').value.trim().toLowerCase();
            const reversed = Array.from(word).reverse().join('');
            show(task, word && word === reversed ? 'Палиндром' : 'Не палиндром');
        });
    }

    // Практикум — задание № 10
    {
        const task = addTask('Практикум — № 10', '<input inputmode="numeric" placeholder="Число"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            show(task, this.value.includes('3') ? 'Есть цифра 3' : 'Цифры 3 нет');
        });
    }

    // Практикум — задание № 11
    {
        const task = addTask('Практикум — № 11', '<p>Первый</p><p>Второй</p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            task.querySelectorAll('p').forEach((p, index) => {
                p.textContent += ' ' + (index + 1);
            });
        });
    }

    // Практикум — задание № 12
    {
        const task = addTask('Практикум — № 12', '<a href="https://example.com/">Пример</a> <a href="#top">Наверх</a>');
        for (const link of task.querySelectorAll('a')) {
            link.textContent += ' (' + link.href + ')';
        }
    }

    // Практикум — задание № 13
    {
        const task = addTask('Практикум — № 13', '<a href="http://example.com/">HTTP</a> <a href="https://example.com/">HTTPS</a>');
        for (const link of task.querySelectorAll('a')) {
            if (link.getAttribute('href').startsWith('http://')) {
                link.textContent += ' →';
            }
        }
    }

    // Практикум — задание № 14
    {
        const task = addTask('Практикум — № 14', '<p>2</p><p>3</p><p>4</p>');
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', function () {
                this.textContent = Number(this.textContent) ** 2;
            });
        }
    }

    // Практикум — задание № 15
    {
        const task = addTask('Практикум — № 15', '<input placeholder="31.12.2016"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            const [day, month, year] = this.value.split('.').map(Number);
            const date = new Date(0);
            date.setFullYear(year, month - 1, day);
            if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
                const weekdays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
                show(task, weekdays[date.getDay()]);
            } else {
                show(task, 'Введите корректную дату');
            }
        });
    }

    // Практикум — задание № 16
    {
        const task = addTask('Практикум — № 16', '<input type="number" min="0" value="0" readonly><button>+1</button><button>−1</button>');
        const input = task.querySelector('input');
        const [plus, minus] = task.querySelectorAll('button');
        plus.addEventListener('click', () => { input.value = Number(input.value) + 1; });
        minus.addEventListener('click', () => { input.value = Math.max(0, Number(input.value) - 1); });
    }

    // Практикум — задание № 17
    {
        const task = addTask('Практикум — № 17', '<input value="0" readonly><p>Первый</p><p>Второй</p><p>Третий</p>');
        const input = task.querySelector('input');
        let count = 0;
        for (const p of task.querySelectorAll('p')) {
            p.addEventListener('click', () => {
                count++;
                input.value = count;
            });
        }
    }

    // Практикум — задание № 18
    {
        const task = addTask('Практикум — № 18', '<div>Длинный текст первого блока</div><div>Длинный текст второго блока</div><div>Короткий</div>');
        for (const div of task.querySelectorAll('div')) {
            if (div.textContent.length > 10) {
                div.textContent = div.textContent.slice(0, 10) + '...';
            }
        }
    }

    // Практикум — задание № 19
    {
        const task = addTask('Практикум — № 19', '<input readonly><button>Сгенерировать</button>');
        const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
        task.querySelector('button').addEventListener('click', () => {
            let text = '';
            for (let i = 0; i < 8; i++) {
                text += alphabet[Math.floor(Math.random() * alphabet.length)];
            }
            task.querySelector('input').value = text;
        });
    }

    // Практикум — задание № 20
    {
        const task = addTask('Практикум — № 20', '<input value="строка"><button>Перемешать</button>');
        const input = task.querySelector('input');
        task.querySelector('button').addEventListener('click', () => {
            const chars = Array.from(input.value);
            for (let i = chars.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const char = chars[i];
                chars[i] = chars[j];
                chars[j] = char;
            }
            input.value = chars.join('');
        });
    }

    // Практикум — задание № 21
    {
        const task = addTask('Практикум — № 21', '<input type="number" value="68" placeholder="Фаренгейт"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const fahrenheit = Number(task.querySelector('input').value);
            task.querySelector('p').textContent = (fahrenheit - 32) * 5 / 9 + ' °C';
        });
    }

    // Практикум — задание № 22
    {
        const task = addTask('Практикум — № 22', '<input type="number" min="0" value="5"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const value = task.querySelector('input').value;
            const number = Number(value);
            const result = task.querySelector('p');
            if (!value || !Number.isInteger(number) || number < 0 || number > 170) {
                result.textContent = 'Введите целое число от 0 до 170';
                return;
            }
            let factorial = 1;
            for (let i = 2; i <= number; i++) {
                factorial *= i;
            }
            result.textContent = factorial;
        });
    }

    // Практикум — задание № 23
    {
        const task = addTask('Практикум — № 23', '<input type="number" value="1" aria-label="a"><input type="number" value="-3" aria-label="b"><input type="number" value="2" aria-label="c"><p></p><button>Проверить</button>');
        task.querySelector('button').addEventListener('click', () => {
            const [a, b, c] = Array.from(task.querySelectorAll('input'), input => Number(input.value));
            const result = task.querySelector('p');
            const d = b ** 2 - 4 * a * c;
            if (a === 0) {
                result.textContent = 'Для квадратного уравнения a должно отличаться от нуля';
            } else if (d < 0) {
                result.textContent = 'Действительных корней нет';
            } else if (d === 0) {
                result.textContent = -b / (2 * a);
            } else {
                const x1 = (-b - Math.sqrt(d)) / (2 * a);
                const x2 = (-b + Math.sqrt(d)) / (2 * a);
                result.textContent = x1 + ', ' + x2;
            }
        });
    }

}
