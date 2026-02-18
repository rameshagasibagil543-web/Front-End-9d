let red = document.getElementById("red-light-id")

let yellow = document.getElementById("yellow-light-id")

let green = document.getElementById("green-light-id")

function stop(){
    red.style.background="red" 
    console.log(red);
    yellow.style.background="#fff" 
    green.style.background="#fff" 

}

function ready(){
      red.style.background="#fff" 
    console.log(yellow);
    yellow.style.background="#f0ec09"
    
    green.style.background="#fff" 
    
}

function go(){
      red.style.background="#fff" 
    console.log(green);
    yellow.style.background="#fff" 
    green.style.background="#08ff08" 
    
}


