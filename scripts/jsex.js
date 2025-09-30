const listItems = document.querySelectorAll('li');

function toggleDone(e) {
    if (!e.target.className) {
        e.target.className = 'done'; 
        e.target.className += ' test';     
    }else{
        console.log(e.target.className);
        e.target.className = '';
    }

}

listItems.forEach(i => i.addEventListener("click", toggleDone));