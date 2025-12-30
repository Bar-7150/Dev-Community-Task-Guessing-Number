let randomNum = Math.floor(Math.random() * 100 + 1);
const card = document.querySelector(".card");
const front = document.querySelector(".front");
const back = document.querySelector(".back");
const result = document.querySelector(".result");
function flipCard() {
    card.classList.toggle('flipped');
    front.classList.toggle("none");
    back.classList.toggle("block");
    result.style.width = "120px";
}
function game() {

    let userGuess = document.getElementById("inp").value;
    let display = document.getElementById("display");
    if (userGuess > 100 || userGuess <= 0) {
        display.innerHTML = "I think you're under 6 year old . It's not the time to play this game . Join ICDS first , and then you can enjoy playing it.";
        display.style.color = "rgb(200, 86, 215)";
        result.innerHTML = "Join ICDS";
    } else {

        let diff = userGuess - randomNum;
        let diffCopy = Math.abs(diff);
        // console.log(userGuess);
        // console.log(diff);
        console.log(randomNum);
        if (diffCopy > 75) {
            // console.log(diff);
            // console.log(diffCopy)

            if (diff > 0) {
                display.innerHTML = "Opps!<br>Your guess is Verry verry High! Decrease 75 or More "

            } else {

                display.innerHTML = "Opps!<br>Your guess is Very Very Low! Increase 75 or more"
            }
            display.style.color = "red";
            result.innerHTML = "Retry";
        }
        else if (diffCopy > 50) {
            if (diff > 0) {
                display.innerHTML = "Opps!<br>Your guess is Very High!Decrease 50 or More"
            }
            else {

                display.innerHTML = "Opps!<br>Your guess is Very Low! Increase 50 or more "

            }
            display.style.color = "red";
            result.innerHTML = "Retry";
        }
        else if (diffCopy > 25) {
            if (diff > 0) {
                display.innerHTML = "Opps!<br>Your guess is too High !Decrease 25 or More "
            } else {

                display.innerHTML = "Opps!<br>Your guess is too Low!Increase 25 or more "
            }
            display.style.color = "red";
            result.innerHTML = "Retry";
        }
        else if (diffCopy > 0) {
            if (diff > 0) {
                display.innerHTML = "Opps!<br>Your guess is near to close!Decrease your value"
            } else {

                display.innerHTML = "Opps!<br>Your guess is near to close! Increase Your Value "
            }
            display.style.color = "red"
            result.innerHTML = "Retry";
        }
        else {
            display.innerHTML = "Congratulation!<br>You Guess the Correct Number"
            display.style.color = "Green";
            result.style.width = "120px";
            result.innerHTML = "Play Again";

            randomNum = Math.floor(Math.random() * 100 + 1);
        }

    }

}
