function function1(){
    let tag = document.createElement('p');
    let text = document.createTextNode("This is my example of appendChild()");

    let node = tag.appendChild(text);

    let root = document.getElementById('parent');

    root.appendChild(node);
}

function function2(){
    let tag = document.createElement('p');
    let text = document.createTextNode("This is my example of insertBefore()")

    let node = tag.appendChild(text);

    let root = document.getElementById('parent');

    let existing_tag = document.getElementById('head4');

    root.insertBefore(node , existing_tag);
}

function function3(){
    let tag = document.createElement('p');
    let text = document.createTextNode("This is my example of replaceChild()")

    let node = tag.appendChild(text);

    let root = document.getElementById('parent');

    let existing_tag = document.getElementById('head5');

    root.replaceChild(node , existing_tag);
}

function function4(){
    let root = document.getElementById('parent');

    let existing_tag = document.getElementById('head2');

    root.removeChild(existing_tag);
}