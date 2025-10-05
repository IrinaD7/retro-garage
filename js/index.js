let btnMenu = document.querySelector('#menu');
let menuBox = document.querySelector('#menu-box');

btnMenu.addEventListener(`click`, function () {
    menuBox.classList.toggle("invisible");
    menuBox.classList.toggle("visible");
});

let cars = [
    {
        name: `Москвич-412`,
        img: `url("assets/Москвич-412.png")`,
        year: '1968<span>г.</span>',
        power: '75<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
    },
    {
        name: `ГАЗ-М-20<br>«Победа»`,
        img: `url("assets/газ-м-20.png")`,
        year: '1950<span>г.</span>',
        power: '52<span>л.с.</span>',
        speed: '105<span>км/ч.</span>',
    },
    {
        name: `ЗАЗ-968`,
        img: `url("assets/заз-968.png")`,
        year: '1986<span>г.</span>',
        power: '45<span>л.с.</span>',
        speed: '120<span>км/ч.</span>',
    },
    {
        name: `ВАЗ-2101`,
        img: `url("assets/ваз-2101.png")`,
        year: '1979<span>г.</span>',
        power: '64<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
    },
    {
        name: `ГАЗ-13<br>«Чайка»`,
        img: `url("assets/газ-13.png")`,
        year: '1980<span>г.</span>',
        power: '195<span>л.с.</span>',
        speed: '160<span>км/ч.</span>',
    },
    {
        name: `ЗИС-110`,
        img: `url("assets/зис-110.png")`,
        year: '1955<span>г.</span>',
        power: '140<span>л.с.</span>',
        speed: '140<span>км/ч.</span>',
    },
    {
        name: `ГАЗ-21`,
        img: `url("assets/газ-21.png")`,
        year: '1957<span>г.</span>',
        power: '80<span>л.с.</span>',
        speed: '130<span>км/ч.</span>',
    },
    {
        name: `ГАЗ-24`,
        img: `url("assets/газ-24.png")`,
        year: '1982<span>г.</span>',
        power: '95<span>л.с.</span>',
        speed: '145<span>км/ч.</span>',
    },
];


function changeImg() {
    let l = cars.length;
    let elem = document.getElementsByTagName("header");
    let i = Math.floor(Math.random() * l);

    elem[0].style.backgroundImage = cars[i].img;

    let nameCar = document.querySelector('#name_car');
    nameCar.innerHTML = cars[i].name;

    let yearCar = document.querySelector('#CarYear');
    yearCar.innerHTML = cars[i].year;

    let powerCar = document.querySelector('#CarPower');
    powerCar.innerHTML = cars[i].power;

    let speedCar = document.querySelector('#CarSpeed');
    speedCar.innerHTML = cars[i].speed;
};

changeImg();
setInterval(changeImg, 5000);

let inputs = document.getElementsByTagName('input');
let btn = document.querySelector('#btn');


btn.addEventListener('click', function () {
    let k = 0;
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value == '') {
            alert('Не все поля заполнены!');
            break;
        }
        else{
            k++;
        }
    }
    if(k == 2){
        for (let j = 0; j < inputs.length; j++){
            inputs[j].value = '';
        }
        alert('Заявка оформлена! Мы вам перезвоним!');
    }
});