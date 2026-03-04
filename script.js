let num_inp = document.getElementById('num-inp')
let btn_inp = document.getElementById('btn')
let message = document.getElementById('message')
let count = 0;
let gameOver = false
let random_num = Math.ceil(Math.random()*10);

function Show() {
    console.log(num_inp.value)
   

    if (num_inp.value == random_num) {
        console.log("Winner!");
        count++;
        if (count == 3)
            gameOver = true

        message.innerHTML = `<p>Winner! ${3-count} tries left!</p>`
        if (gameOver)
            num_inp.remove()
    } 

    else if (num_inp.value < random_num) {
        console.log("Number is lesser")
        count++;
        if (count == 3)
            gameOver = true

        message.innerHTML = `<p>Number is lesser! ${3-count} tries left!</p>`
        if (gameOver)
            num_inp.remove()
    }

    else if (num_inp.value > random_num) {
        console.log("Number is greater")
        count++;
        if (count == 3)
            gameOver = true

        message.innerHTML = `<p>Number is greater! ${3-count} tries left!</p>`
        if (gameOver)
            num_inp.remove()
    }
    console.log(random_num)
}
