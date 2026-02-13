let numsecret = Math.floor(Math.random() * 100) + 1;
let num = 0;

while (num !== numsecret) {
    num = Number(prompt("Guess the number (1 to 100):"));

    let difference = Math.abs(num - numsecret);

    if (num === numsecret) {
        alert("Correct, you guessed the number");
    } else if (difference <= 10) {
        alert("Hot");
    } else {
        alert("Cold");
    }
}