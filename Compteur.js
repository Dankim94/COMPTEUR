let compteur = 0;
const number = document.getElementById('compteur');
document.getElementById('increment').addEventListener('click', () => {
    let maximum = document.getElementById('max');
    let max = parseInt(maximum.value,10);
    if (max>compteur)
    {
        compteur++;
        number.textContent = compteur;
        number.style.color = "green";
    }
    else 
    {
        number.style.color = "red";
    }
    
    
});

document.getElementById('decrement').addEventListener('click',() =>{
    let minimum = document.getElementById('min');
    let min = parseInt(minimum.value,10)
    if (min<compteur)
    {
        compteur--;
        number.textContent = compteur;
        number.style.color = "green";
    }
    else
    {
        number.style.color = "red";
    }
    
});

document.getElementById('reset').addEventListener('click',() => {
    compteur = 0;
    number.textContent = compteur;
    number.style.color = "orange";
});

