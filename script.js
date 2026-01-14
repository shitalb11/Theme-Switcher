const lightBtn = document.getElementById('lightBtn');
const darkBtn = document.getElementById('darkBtn');
const colorPicker = document.getElementById('colorPicker');

lightBtn.addEventListener('click', () => {
    document.body.style.backgroundColor = '#f0f0f0';
    document.body.style.color = '#333';
});

darkBtn.addEventListener('click', () => {
    document.body.style.backgroundColor = '#333';
    document.body.style.color = '#f0f0f0';
});

colorPicker.addEventListener('input', (e) => {
    document.body.style.backgroundColor = e.target.value;
});
