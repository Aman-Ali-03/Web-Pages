const guessingnumber = Math.floor(Math.random()*100+1);
const num = document.getElementById("num");
const Hint = document.getElementById("Hint");
const guess = document.getElementById("guess");
const butt = document.getElementById("butt");

butt.addEventListener("click",()=>{
    const usernum = Number(num.value);
    if(usernum<guessingnumber)
    {
        Hint.textContent = `📈 Too low! Try a bigger number.`;
    }
    else if(usernum>guessingnumber)
    {
        Hint.textContent = `📉 Too high! Try a smaller number.`;
    }
    else
    {
        Hint.textContent = `🎉 Congratulations! You guessed it!`;
    }
})