const btnPlus = document.getElementById("btnPlus");
const N = document.getElementById("N");
const btnMinus = document.getElementById("btnMinus");

let i = 0;

function minus() {
    if (i > 0) {
        i--;
        N.innerHTML = i;
    }
}

function plus() {
    i++;
    N.innerHTML = i;
}