// Лабораторная работа № 18. Атрибуты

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

    // Метод получения атрибутов — задание № 1
    {
        const task = addTask('Метод получения атрибутов — № 1', '<input value="text"><output aria-live="polite"></output>');
        show(task, task.querySelector('input').getAttribute('value'));
    }

    // Метод получения атрибутов — задание № 2
    {
        const task = addTask('Метод получения атрибутов — № 2', '<input class="www zzz"><output aria-live="polite"></output>');
        show(task, task.querySelector('input').getAttribute('class'));
    }

    // Метод установки атрибутов — задание № 1
    {
        const task = addTask('Метод установки атрибутов — № 1', '<input>');
        task.querySelector('input').setAttribute('value', 'text');
    }

    // Метод установки атрибутов — задание № 2
    {
        const task = addTask('Метод установки атрибутов — № 2', '<input><output aria-live="polite"></output>');
        const input = task.querySelector('input');
        input.setAttribute('class', 'valid');
        show(task, input.getAttribute('class'));
    }

    // Метод удаления атрибутов — задание № 1
    {
        const task = addTask('Метод удаления атрибутов — № 1', '<input value="text"><output aria-live="polite"></output>');
        const input = task.querySelector('input');
        input.removeAttribute('value');
        show(task, 'Атрибут value есть: ' + input.hasAttribute('value'));
    }

    // Метод проверки атрибутов — задание № 1
    {
        const task = addTask('Метод проверки атрибутов — № 1', '<input value="text"><output aria-live="polite"></output>');
        show(task, task.querySelector('input').hasAttribute('value'));
    }

    // Пользовательские атрибуты — задание № 1
    {
        const task = addTask('Пользовательские атрибуты — № 1', '<div data-text="str">text</div>');
        task.querySelector('div').addEventListener('click', function () {
            this.textContent += this.dataset.text;
        });
    }

    // Пользовательские атрибуты — задание № 2
    {
        const task = addTask('Пользовательские атрибуты — № 2', '<div data-num="1">text</div><div data-num="2">text</div><div data-num="3">text</div><div data-num="4">text</div><div data-num="5">text</div>');
        for (const div of task.querySelectorAll('div')) {
            div.addEventListener('click', function () {
                this.textContent += ' ' + this.dataset.num;
            });
        }
    }

    // Пользовательские атрибуты — задание № 3
    {
        const task = addTask('Пользовательские атрибуты — № 3', '<button data-clicks="0">Считать клики</button><button>Показать счётчик</button><output aria-live="polite"></output>');
        const [counter, display] = task.querySelectorAll('button');
        counter.addEventListener('click', function () {
            this.dataset.clicks = Number(this.dataset.clicks) + 1;
        });
        display.addEventListener('click', () => show(task, counter.dataset.clicks));
    }

    // Пользовательские атрибуты — задание № 4
    {
        const task = addTask('Пользовательские атрибуты — № 4', '<input data-length="5" placeholder="Ровно 5 символов"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            const length = Number(this.dataset.length);
            show(task, this.value.length === length ? '' : 'Введите ровно ' + length + ' символов');
        });
    }

    // Пользовательские атрибуты — задание № 5
    {
        const task = addTask('Пользовательские атрибуты — № 5', '<input data-min="5" data-max="10" placeholder="От 5 до 10 символов"><output aria-live="polite"></output>');
        task.querySelector('input').addEventListener('blur', function () {
            const min = Number(this.dataset.min);
            const max = Number(this.dataset.max);
            const length = this.value.length;
            show(task, length < min || length > max ? 'Введите от ' + min + ' до ' + max + ' символов' : '');
        });
    }

    // Имена атрибутов с дефисами — задание № 1
    {
        const task = addTask('Имена атрибутов с дефисами — № 1', '<div data-product-price="1000" data-product-amount="5">Товар: яблоки</div>');
        task.querySelector('div').addEventListener('click', function () {
            const price = Number(this.dataset.productPrice);
            const amount = Number(this.dataset.productAmount);
            this.textContent += ' ' + price * amount;
        });
    }

    // Обращение к атрибутам через методы — задание № 1
    {
        const task = addTask('Обращение к атрибутам через методы — № 1', '<p>Первый</p><p>Второй</p><p>Третий</p><output aria-live="polite"></output>');
        const paragraphs = task.querySelectorAll('p');
        paragraphs.forEach((p, index) => {
            p.setAttribute('data-num', index + 1);
        });
        show(task, Array.from(paragraphs, p => p.getAttribute('data-num')).join(', '));
    }

    // Массив CSS классов — задание № 1
    {
        const task = addTask('Массив CSS классов — № 1', '<p class="www ggg zzz">Абзац</p><output aria-live="polite"></output>');
        show(task, task.querySelector('p').classList.length);
    }

    // Массив CSS классов — задание № 2
    {
        const task = addTask('Массив CSS классов — № 2', '<p class="www ggg zzz">Абзац</p><output aria-live="polite"></output>');
        const classes = [];
        for (const name of task.querySelector('p').classList) {
            classes.push(name);
        }
        show(task, classes.join(', '));
    }

    // Добавление CSS классов — задание № 1
    {
        const task = addTask('Добавление CSS классов — № 1', '<p class="www ggg zzz">Абзац</p><output aria-live="polite"></output>');
        const p = task.querySelector('p');
        p.classList.add('xxx');
        show(task, p.className);
    }

    // Удаление CSS классов — задание № 1
    {
        const task = addTask('Удаление CSS классов — № 1', '<p class="www ggg zzz">Абзац</p><output aria-live="polite"></output>');
        const p = task.querySelector('p');
        p.classList.remove('www', 'zzz');
        show(task, p.className);
    }

    // Проверка CSS классов — задание № 1
    {
        const task = addTask('Проверка CSS классов — № 1', '<p class="www ggg zzz">Абзац</p><output aria-live="polite"></output>');
        show(task, task.querySelector('p').classList.contains('ggg'));
    }

    // Тогглинг CSS классов — задание № 1
    {
        const task = addTask('Тогглинг CSS классов — № 1', '<p>Абзац</p><button>Переключить класс www</button><output aria-live="polite"></output>');
        const p = task.querySelector('p');
        task.querySelector('button').addEventListener('click', () => {
            p.classList.toggle('www');
            show(task, 'Класс www есть: ' + p.classList.contains('www'));
        });
    }

}
