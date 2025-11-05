let x = document.querySelector('header nav ul');
let m = document.getElementById('menuBtn');

m.onclick = () => {
 x.classList.toggle('active');
}



let iconBtn = document.querySelectorAll('.z');

iconBtn.forEach(e => {

    let icon = e.querySelector('i');
    console.log(icon);
    icon.onclick = () => {

        let pTag = e.querySelector('p');
        console.log(pTag);
        pTag.classList.toggle('active');

        // changeing the icon
        if (icon.classList.contains('fa-plus')) {
            icon.classList.replace('fa-plus', 'fa-minus');
        } else if (icon.classList.contains('fa-minus')){
            icon.classList.replace('fa-minus', 'fa-plus');
        }
    }

})