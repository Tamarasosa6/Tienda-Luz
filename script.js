   const luz = document.getElementById('luz');
    const btnEncender = document.getElementById('btnEncender');
    const btnApagar = document.getElementById('btnApagar');

    btnEncender.addEventListener('click', () => {
      luz.src = 'img/on.png';
    });

    btnApagar.addEventListener('click', () => {
      luz.src = 'img/off.png';
    });