function updateclock(){
    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();
    const clock = document.getElementById("clock");
    const time = `${hour}:${min}:${sec}`;
    clock.textContent = time;
}

updateclock();
setInterval(updateclock,1000);