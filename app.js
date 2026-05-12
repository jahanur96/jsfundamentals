// js selectors
jubayer = amman =  'admin';
nadim = 'user';

// admin = 1;
// user = 2;

let domSelector = document.getElementById('dom');

domSelector.addEventListener("mouseover", function () {
   domSelector.style.color = 'green';
    domSelector.style.background = 'red';
});
domSelector.addEventListener("mouseout", function () {
   domSelector.style.color = '';
    domSelector.style.background = '';
});

let button = document.getElementById('button');

if (amman == 'admin') {
    button.style.display = 'block';
    button.style.visibility = 'visible';
    button.style.opacity = '1';
}else{
    button.style.display = 'none';
    button.style.visibility = 'hidden';
    button.style.opacity = '0';
}





// document.getElementsByClassName()
// document.getElementsByTagName()
// document.querySelector()
// document.querySelectorAll()