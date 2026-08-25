function createForm() {

    const main = qs('main');
    const div = ce('div', 'form'); // div med klassen form 
    const form = ce('form');
    const inp1 = ce('input');
    const inp2 = ce('input');
    const inp3 = ce('input');
    const submit = ce('input', 'submit');

    inp1.type = "text"; 
    inp1.placeholder = "name first player?";
    inp2.type = "text";
    inp2.placeholder = "name second player?";
    inp3.type = "text";
    inp3.placeholder = "name third player?";

    submit.type = "submit";
    submit.value = "save";

    form.appendChild(inp1);
    form.appendChild(inp2);
    form.appendChild(inp3);
    form.appendChild(submit);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("rawr");
    });

    div.appendChild(form);
    main.appendChild(div);

}

// helpers
function qs(selector) {
    const el = document.querySelectorAll(selector);

    if (el.length == 1) return el[0]; //returnera ett element! onödigt med array vid ett element 
    return el; //annars returnera el 
}

// ce --> create element, we will need ts alot apparently 
function ce(elementType, className = null) { //vi kan kalla på funktionen med ett element därför att classname är null som default 
    const el = document.createElement(elementType);
    if (className) el.classList.add(className); //om det finns ett className så läggs det till i elementet 
    return el; 
}