let btnMenu = document.querySelector('#menu');
let menuBox = document.querySelector('#menu-box');

btnMenu.addEventListener(`click`, function () {
    menuBox.classList.toggle("invisible");
    menuBox.classList.toggle("visible");
});

let cars = [
    {
        name: `Москвич-412`,
        img: `assets/Москвич-412.png`,
        year: '1968<span>г.</span>',
        power: '75<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B8%D1%87-412',
    },
    {
        name: `ГАЗ-М-20`,
        img: `assets/газ-м-20.png`,
        year: '1950<span>г.</span>',
        power: '52<span>л.с.</span>',
        speed: '105<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%93%D0%90%D0%97-%D0%9C-20_%C2%AB%D0%9F%D0%BE%D0%B1%D0%B5%D0%B4%D0%B0%C2%BB',
    },
    {
        name: `ЗАЗ-968`,
        img: `assets/заз-968.png`,
        year: '1986<span>г.</span>',
        power: '45<span>л.с.</span>',
        speed: '120<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%97%D0%90%D0%97-968',
    },
    {
        name: `ВАЗ-2101`,
        img: `assets/ваз-2101.png`,
        year: '1979<span>г.</span>',
        power: '64<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%92%D0%90%D0%97-2101',
    },
    {
        name: `ГАЗ-13`,
        img: `assets/газ-13.png`,
        year: '1980<span>г.</span>',
        power: '195<span>л.с.</span>',
        speed: '160<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%93%D0%90%D0%97-13',
    },
    {
        name: `ЗИС-110`,
        img: `assets/зис-110.png`,
        year: '1955<span>г.</span>',
        power: '140<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%97%D0%98%D0%A1-110',
    },
    {
        name: `ГАЗ-21`,
        img: `assets/газ-21.png`,
        year: '1957<span>г.</span>',
        power: '80<span>л.с.</span>',
        speed: '130<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%93%D0%90%D0%97-21',
    },
    {
        name: `ГАЗ-24`,
        img: `assets/газ-24.png`,
        year: '1982<span>г.</span>',
        power: '95<span>л.с.</span>',
        speed: '145<span>км/ч.</span>',
        link: 'https://ru.wikipedia.org/wiki/%D0%93%D0%90%D0%97-24',
    },
];

let box = document.querySelector('.card-box');

for (let i = 0; i < cars.length; i++) {
    box.innerHTML += `<div class="card">
                        <img src="${cars[i].img}" alt="" class="card-img">
                        <p class="card-name">
                            ${cars[i].name}
                        </p>
                        <div class="card-avto-info">
                            <div class="card-avto-info-item">
                                <p class="card-num-imfo">
                                    ${cars[i].year}
                                </p>
                                <p class="card-text-info">
                                    Год выпуска
                                </p>
                            </div>
                            <div class="card-avto-info-item">
                                <p class="card-num-imfo">
                                    ${cars[i].power}
                                </p>
                                <p class="card-text-info">
                                    Мощность
                                </p>
                            </div>
                            <div class="card-avto-info-item">
                                <p class="card-num-imfo">
                                    ${cars[i].speed}
                                </p>
                                <p class="card-text-info">
                                    Макс. скорость
                                </p>
                            </div>
                        </div>
                        <div class="card-avto-info card-btn-box">
                            <button class="card-btn">
                                <p class="block_text btn-text">
                                    Арендовать
                                </p>
                            </button>
                            <div class="a-text">
                                <a href="${cars[i].link}" class="card-a" target="blank">Подробнее</a>
                            </div>
                        </div>
                    </div>`
}


let closeBtn = document.querySelector('#close-btn');
let form = document.querySelector('.form-rent-box');
let buttons = document.querySelectorAll('.card-btn');
let rent = document.querySelector('#btn-rent');
let inputs = document.getElementsByTagName('input');


for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
        form.style.display = 'flex';
    });
}

closeBtn.addEventListener('click', function () {
    form.style.display = 'none';
});

rent.addEventListener('click', function () {
    let k = 0;
    for (let i = 0; i < inputs.length - 1; i++) {
        if (inputs[i].value == '') {
            alert('Не все поля заполнены!');
            break;
        }
        else{
            k++;
        }
    }
    if(k == 3){
        for (let j = 0; j < inputs.length; j++){
            inputs[j].value = '';
        }
        form.style.display = 'none';
        alert('Автомобиль забронирован! Хорошего дня! 😉');
    }
});








