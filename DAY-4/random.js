let input = document.getElementById("userbetvalue");
console.log(input);

let result = document.getElementById("statusid");
console.log(result);

let randombet = Math.ceil(Math.random() * 20);
console.log(randombet);

function check() {
    if (input.value == "") {
        alert("do your bet");
} else {
        let userbetvalue = parseInt(input.value); // convert input to number

        if (userbetvalue === randombet) {
            result.textContent = "result = you are the winner";
} else if (userbetvalue > randombet) {
            result.textContent = "result = your bet is large number";
    } else if (userbetvalue < randombet) {
            result.textContent = "result = your bet is low number";
    }
    }
}