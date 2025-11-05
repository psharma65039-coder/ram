let x = document.querySelector('header nav ul');
let y = document.getElementById('menuBtn');

y.onclick = () => {
    x.classList.toggle('active');
}