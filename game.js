let numsecret = Math.floor(Math.random() * 100) + 1;
let num = 0;

while (num !== numsecret) {
    num = Number(prompt("Guess the number in the range of 1 to 100:"));

    let difference = Math.abs(num - numsecret);

    if (num === numsecret) {
        alert("This is the secret number");
    } else if (difference <= 10) {
        alert("Hot");
    } else {
        alert("Cold");
    }
}