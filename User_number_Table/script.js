const num = document.getElementById("num");
const Table = document.getElementById("Table");

function tableprint()
{
    let output = "";
    let number = Number(num.value);
    if(number==0)
    {
        Table.textContent = "Enter a valid number.";
    }
    else{
        for(let i=1; i<11; i++)
        {
            output += `${number} x ${i} = ${number * i} \n`;
        }
        Table.textContent = output;
    }
}