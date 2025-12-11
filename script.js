const anterior = document.getElementById("prev");
const Sucessor = document.getElementById("next");
const itens = document.querySelectorAll('.item');
const Dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');
const list =  document.querySelector('.list');

let active = 0;
const total = itens.length;
let timer;

function update(direction) {

    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    if(direction > 0) {
       active = active + 1


       if(active === total){
        active = 0
       }
    }
    
    else if(direction < 0) {
        active = active - 1

        if(active < 0) {
            active = total - 1
        }
    }

    itens[active].classList.add('active')
    Dots[active].classList.add('active')

    numberIndicator.textContent = String(active + 1).padStart(2,'0')

}
 clearInterval(timer)
 timer = setInterval(() => {
        update(1)
    }, 5000);

anterior.addEventListener('click', () => {
    update(-1)
})

Sucessor.addEventListener('click', () => {
    update(1)
})