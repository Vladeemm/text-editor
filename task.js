const clean = document.querySelector(".clean");
const editor = document.getElementById('editor');

if (localStorage.getItem('text') !== null) {
    editor.value = localStorage.getItem('text');
}; 

clean.addEventListener('click', () => {
    editor.value = '';
    localStorage.clear();
});

editor.addEventListener('input', () => {
    localStorage.setItem('text', editor.value);
});
