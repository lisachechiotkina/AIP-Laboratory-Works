'use strict';

// Урок 379. Стилизация через атрибут style.
const sizeExample = document.querySelector('#size-example');
document.querySelector('#size-button').addEventListener('click', () => {
    sizeExample.style.width = '240px';
    sizeExample.style.height = '100px';
    sizeExample.style.border = '2px solid #44675c';
});

// Урок 380. Стилизация свойств с дефисом.
const textExample = document.querySelector('#text-example');
document.querySelector('#text-button').addEventListener('click', () => {
    textExample.style.fontSize = '20px';
    textExample.style.borderTop = '2px solid #44675c';
    textExample.style.backgroundColor = '#e0eee8';
});

// Урок 381. Исключение при стилизации элементов.
const listItems = document.querySelectorAll('#float-example li');
document.querySelector('#float-button').addEventListener('click', () => {
    for (const item of listItems) {
        item.style.cssFloat = 'left';
    }
});

// Урок 382. Стилизация через CSS классы.
const addParagraph = document.querySelector('#add-styles .example');
for (const button of document.querySelectorAll('#add-styles button')) {
    button.addEventListener('click', () => {
        addParagraph.classList.add(button.dataset.style);
    });
}

// Урок 383. Повторное нажатие отменяет действие.
const toggleParagraph = document.querySelector('#toggle-styles .example');
for (const button of document.querySelectorAll('#toggle-styles button')) {
    button.addEventListener('click', () => {
        const applied = toggleParagraph.classList.toggle(button.dataset.style);
        button.setAttribute('aria-pressed', String(applied));
    });
}

// Урок 384. Показ и скрытие блока средствами CSS.
const visibilityButton = document.querySelector('#visibility-button');
const visibilityExample = document.querySelector('#visibility-example');
visibilityButton.addEventListener('click', () => {
    const visible = visibilityExample.classList.toggle('active');
    visibilityButton.setAttribute('aria-expanded', String(visible));
    visibilityButton.textContent = visible ? 'Скрыть блок' : 'Показать блок';
});
