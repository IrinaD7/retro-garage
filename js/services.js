let btnMenu = document.querySelector('#menu');
let menuBox = document.querySelector('#menu-box');

btnMenu.addEventListener(`click`, function () {
    menuBox.classList.toggle("invisible");
    menuBox.classList.toggle("visible");
});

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