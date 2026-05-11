let counter = 0;
let saved = localStorage.getItem('counter');
if (saved !== null) {
    counter = Number(saved);
}

let counterEl = document.getElementById('counter');
let cpsEl = document.getElementById('cps');
let btn = document.getElementById('btn');

counterEl.innerText = counter;

let firstClickTime = null;
let sessionClicks = 0;

btn.addEventListener('click', function() {
    counter = counter + 1;
    counterEl.innerText = counter;
    localStorage.setItem('counter', counter);

    sessionClicks = sessionClicks + 1;
    if (firstClickTime === null) {
        firstClickTime = Date.now();
    }
});

setInterval(function() {
    if (firstClickTime !== null) {
        let elapsed = (Date.now() - firstClickTime) / 1000;
        let cps = sessionClicks / elapsed;
        cpsEl.innerText = cps.toFixed(2);
    }
}, 100);