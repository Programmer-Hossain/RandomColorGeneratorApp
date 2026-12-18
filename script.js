const colorBox = document.getElementById('colorBox');

const generateBtn = document.getElementById('generateBtn');

generateBtn.addEventListener('click', function(){

    const color = Math.floor(Math.random()*16777216);

    const randomColor = '#' + color.toString(16).padStart(8,'0');

    colorBox.textContent = randomColor;

    colorBox.style.background = randomColor;

});