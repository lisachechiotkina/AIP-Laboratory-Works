// Лабораторная работа № 16. Время

{
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    // Учебный пример. Здесь можно указать свою дату рождения.
    const birthday = new Date(2006, 4, 15);
    const start = new Date(2000, 8, 1);
    const end = new Date(2010, 1, 15);
    const dayStart = new Date(year, month, today.getDate());
    const nextDay = new Date(year, month, today.getDate() + 1);
    const hourMs = 60 * 60 * 1000;
    const weekdays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

    function addZero(num) {
        return num < 10 ? '0' + num : String(num);
    }

    function formatDate(date) {
        return [addZero(date.getDate()), addZero(date.getMonth() + 1), date.getFullYear()].join('.');
    }

    function dayNumber(date) {
        return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / (24 * hourMs);
    }

    function daysBetween(first, second) {
        return dayNumber(second) - dayNumber(first);
    }

    function fullMonths(first, second) {
        let months = (second.getFullYear() - first.getFullYear()) * 12 + second.getMonth() - first.getMonth();
        if (second.getDate() < first.getDate()) {
            months--;
        }
        return months;
    }

    function isWeekend(date) {
        return date.getDay() === 0 || date.getDay() === 6;
    }

    function isLeap(year) {
        return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }

    function sameDateNextYear(targetYear) {
        // Для 29 февраля в невисокосном году берём 28 февраля.
        const last = new Date(targetYear, month + 1, 0).getDate();
        return new Date(targetYear, month, Math.min(today.getDate(), last));
    }

    function compareDates(first, second) {
        if (first === second) {
            console.log('Даты равны');
        } else {
            console.log('Более поздняя дата: ' + (first > second ? first : second));
        }
    }

    // Работа с объектом Date — задание № 1
    console.log(today.getDate());

    // Работа с объектом Date — задание № 2
    console.log(today.getMonth() + 1);

    // Работа с объектом Date — задание № 3
    console.log(today.getFullYear());

    // Форматирование — задание № 1
    {
        const time = [today.getHours(), today.getMinutes(), today.getSeconds()].map(addZero).join(':');
        const date = formatDate(today);
        console.log(time + ' ' + date);
    }

    // Смена формата даты — задание № 1
    console.log('2025-12-31'.split('-').reverse().join('.'));

    // Получение дня недели — задание № 1
    console.log(today.getDay());

    // Получение дня недели — задание № 2
    console.log(isWeekend(today) ? 'Выходной' : 'Рабочий день');

    // Получение дня недели — задание № 3
    console.log((7 - today.getDay()) % 7); // В воскресенье результат равен 0.

    // Вывод даты словом — задание № 1
    {
        const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
        console.log(months[today.getMonth()]);
    }

    // Установка времени — задание № 1
    console.log(weekdays[birthday.getDay()]);

    // Формат timestamp — задание № 1
    console.log(new Date(2025, 0, 1).getTime());

    // Разность между timestamp — задание № 1
    console.log(daysBetween(new Date(1988, 2, 1), new Date(2000, 0, 10)));

    // Разность между timestamp — задание № 2
    console.log(fullMonths(birthday, today));

    // Разность объектов с датами — задание № 1
    console.log(end - start);

    // Разность объектов с датами — задание № 2
    console.log(daysBetween(start, end));

    // Разность объектов с датами — задание № 3
    console.log(fullMonths(start, end));

    // Разность объектов с датами — задание № 4
    console.log(Math.floor(fullMonths(start, end) / 12));

    // Автоматическая корректировка дат — задание № 1
    // 07.03.2018. После 28 февраля остаётся 7 дней марта.
    console.log(new Date(2018, 1, 35).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 2
    // 01.04.2019. Индекс 15 означает апрель следующего года.
    console.log(new Date(2018, 15, 1).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 3
    // 01.05.2018. В апреле 30 дней.
    console.log(new Date(2018, 3, 31).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 4
    // 03.03.2018. После 28 февраля остаётся 3 дня марта.
    console.log(new Date(2018, 1, 31).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 5
    // 02.02.2019. Индекс 12 означает январь 2019 года, а 33-е января — 2 февраля.
    console.log(new Date(2018, 12, 33).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 6
    // 02.11.2020. Индекс 33 означает октябрь 2020 года, а 33-е октября — 2 ноября.
    console.log(new Date(2018, 33, 33).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 7
    // 31.05.2018. Нулевой день июня — последний день мая.
    console.log(new Date(2018, 5, 0).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 8
    // 31.12.2017. Нулевой день января — последний день декабря.
    console.log(new Date(2018, 0, 0).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 9
    // 28.11.2016. Месяц -12 означает январь 2017 года, день -33 на 34 дня раньше 1 января.
    console.log(new Date(2018, -12, -33).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 10
    // 01.01.2018, 23:01:00. 60 секунд переносятся в минуты.
    console.log(new Date(2018, 0, 1, 23, 0, 60).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 11
    // 02.01.2018, 00:00:00. 60 минут дают ещё час, а 24:00 — начало следующего дня.
    console.log(new Date(2018, 0, 1, 23, 60, 0).toLocaleString('ru-RU'));

    // Автоматическая корректировка дат — задание № 12
    // 05.01.2018, 05:41:40. Лишние секунды, минуты и часы переходят в старшие единицы.
    console.log(new Date(2018, 0, 1, 100, 100, 100).toLocaleString('ru-RU'));

    // Нахождение последнего дня месяца — задание № 1
    {
        // Здесь месяцы нумеруются от 1 до 12.
        function lastDay(month, year) {
            return new Date(year, month, 0).getDate();
        }

        console.log(lastDay(2, 2024)); // 29
    }

    // Нахождение последнего дня месяца — задание № 2
    console.log(weekdays[new Date(2025, 5, 0).getDay()]); // суббота

    // Определение високосного года — задание № 1
    console.log(isLeap(2024), isLeap(2025)); // true, false

    // Проверка корректности — задание № 1
    {
        function checkDate(year, month, day) {
            const date = new Date(0);
            date.setFullYear(year, month, day);
            return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day;
        }

        console.log(checkDate(2025, 0, 31)); // true
        console.log(checkDate(2025, 0, 32)); // false
    }

    // Получение дня текущего года — задание № 1
    console.log(weekdays[new Date(year, 11, 31).getDay()]);

    // День следующего или предыдущего месяца — задание № 1
    // Январь обрабатывается автоматически: месяц -1 — декабрь предыдущего года.
    console.log(formatDate(new Date(year, -1, 1)));

    // День следующего или предыдущего месяца — задание № 2
    {
        // Если такого числа в прошлом месяце нет, берём его последний день.
        const day = Math.min(today.getDate(), new Date(year, month, 0).getDate());
        console.log(weekdays[new Date(year, month - 1, day).getDay()]);
    }

    // День следующего или предыдущего года — задание № 1
    console.log(weekdays[new Date(year + 1, 11, 31).getDay()]);

    // День следующего или предыдущего года — задание № 2
    console.log(weekdays[sameDateNextYear(year + 1).getDay()]);

    // День следующего или предыдущего года — задание № 3
    console.log(weekdays[sameDateNextYear(year - 1).getDay()]);

    // Разность моментов — задание № 1
    console.log(daysBetween(new Date(year, 0, 1), new Date(year, 8, 10)));

    // Разность моментов — задание № 2
    console.log(daysBetween(new Date(year, month, 20), new Date(year, month + 1, 10)));

    // Момент времени дня — задание № 1
    console.log((today - new Date(year, month, today.getDate() - 1, 12)) / hourMs);

    // Начало дня — задание № 1
    console.log((today - dayStart) / hourMs);

    // Конец дня — задание № 1
    console.log((nextDay - today) / hourMs);

    // Циклическая проверка моментов времени — задание № 1
    {
        let count = 0;
        for (let y = 2000; y <= year; y++) {
            if (isWeekend(new Date(y, 0, 1))) {
                count++;
            }
        }
        console.log(count);
    }

    // Практика на получение моментов времени — задание № 1
    console.log(Math.floor((today - dayStart) / 1000));

    // Практика на получение моментов времени — задание № 2
    console.log(Math.floor((nextDay - today) / 1000));

    // Практика на получение моментов времени — задание № 3
    console.log(daysBetween(today, new Date(year + 1, 0, 1)));

    // Практика на получение моментов времени — задание № 4
    {
        let count = 0;
        for (let m = 0; m < 12; m++) {
            if (new Date(year, m, 13).getDay() === 5) {
                count++;
            }
        }
        console.log(count);
    }

    // Практика на получение моментов времени — задание № 5
    console.log(new Date(year, month - 3, 1).getFullYear());

    // Практика на получение моментов времени — задание № 6
    console.log(weekdays[new Date(year, month + 1, 0).getDay()]);

    // Практика на получение моментов времени — задание № 7
    console.log(isLeap(year));

    // Практика на получение моментов времени — задание № 8
    {
        let previous = year - 1;
        while (!isLeap(previous)) {
            previous--;
        }
        console.log(previous);
    }

    // Практика на получение моментов времени — задание № 9
    {
        let next = year + 1;
        while (!isLeap(next)) {
            next++;
        }
        console.log(next);
    }

    // Строковое сравнение — задание № 1
    compareDates('2020-11-30', '2020-12-01');

    // Сравнение даты без года — задание № 1
    compareDates('09-21', '09-23');

    // Попадание даты в промежуток — задание № 1
    {
        function zodiac(month, day) {
            const signs = ['Козерог', 'Водолей', 'Рыбы', 'Овен', 'Телец', 'Близнецы',
                'Рак', 'Лев', 'Дева', 'Весы', 'Скорпион', 'Стрелец'];
            const changes = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
            return signs[day < changes[month - 1] ? month - 1 : month % 12];
        }

        console.log(zodiac(9, 21)); // Дева
    }

    // Сравнение объектов с датой — задание № 1
    {
        const noon = new Date(year, month, today.getDate(), 12);
        console.log(today >= noon ? 'Полдень уже наступил' : 'Полдень ещё не наступил');
    }

    // Сравнение объектов с датой — задание № 2
    {
        const middle = new Date(year, month, 15);
        console.log(today >= middle ? '15-е число уже наступило' : '15-е число ещё не наступило');
    }

}
