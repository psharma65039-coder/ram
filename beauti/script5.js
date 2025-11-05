let x = document.querySelector('header nav ul');
let m = document.getElementById('menuBtn');

m.onclick = () => {
 x.classList.toggle('active');
}




let a = document.getElementById("frist");
// console.log(a);
let b = document.getElementById("second");
let c = document.getElementById("third");
let d = document.getElementById("coures");
let e = document.getElementById("message");
let button = document.getElementById("btn");

button.onclick = (g) => {
    if (a.value == "") {
        g.preventDefault();
        alert("Please Fill Full Name");
        a.style.border = "1px solid red";
    }else{
        a.style.border = "1px solid blue";
        if (b.value == "") {
            g.preventDefault();
            alert("Please Fill Your Age");
            b.style.border = "1px solide red";
        } else {
            b.style.border = "1px solid blue";
            if (c.value == ""){
                g.preventDefault();
                alert("Please Fill Phone Number");
                c.style.border = "1px solid red";
            } else {
                c.style.border = "1px solide blue";
                if (d.value ==""){
                    g.preventDefault();
                    alert("Please Fill The coures");
                    d.style.border = "1px solid red";
                }else { 
                    d.style.border = "1px solid bule";
                    if (e.value ==""){
                        g.preventDefault();
                        alert("Please Fill The message");
                        e.style.border = "1px solid red";
                    }else {
                        e.style.border = "1px solid bule";
                    }
                }
            }
        }
    }

}