function plus() {
    let counter_value = document.querySelector(".counter_value")
    let num = Number(counter_value.textContent);
    counter_value.textContent = num + 1
}

function minus() {
    let counter_value = document.querySelector(".counter_value")
    let num = Number(counter_value.textContent);
    if (num > 0) {
        counter_value.textContent = num - 1
    }
}

function reset() {
    let counter_value = document.querySelector(".counter_value")
    counter_value.textContent = 0
}
