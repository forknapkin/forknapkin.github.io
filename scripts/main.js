const testHeading = document.querySelector('h1.test');
testHeading.textContent = 'Hello world!';

const myImage = document.querySelector('img');

myImage.addEventListener("click", ()=>{
    const mySrc = myImage.getAttribute('src');
    if(mySrc === 'images/firefox-icon.png'){
        myImage.setAttribute('src','images/logo.png');
        myImage.setAttribute('width', '256px');
    }else{
        myImage.setAttribute('src','images/firefox-icon.png');
    }
});

let myButton = document.querySelector('button');
let myHeading = document.querySelector('h1.moz');
let resetButton = document.querySelector('.reset');

function setUserName(){
    const myName = prompt("Please enter your name.");
    if(!myName){
        setUserName();
    }
    else{
        localStorage.setItem('name', myName);
        myHeading.textContent = `Mozilla is cool, ${myName}`;
    }
}
function resetUserName(){
    localStorage.removeItem('name');
    myHeading.textContent = 'Mozilla is cool';
}
if(!localStorage.getItem('name')){
    setUserName();
}
else{
    const storedName = localStorage.getItem('name');
    myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.onclick = function(){
    setUserName();
}
resetButton.addEventListener("click", resetUserName);