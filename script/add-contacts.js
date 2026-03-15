
import{addcontact,render} from "./save-details.js"
const el= {

    concat:document.querySelector('#contact_list_container'),

    form: document.querySelector('form'),
    nameInput: document.querySelector('#name'),
    phonInput: document.querySelector('#phon'),
    addBth: document.querySelector('button')
};

el.phonInput.addEventListener('keydown',(ev) => {
    const key= ev.key;
    if ((key<'0'|| key>'9') && (key !=='-')){
         ev.preventDefault();
         }
}) 




el.form.addEventListener('submit',(ev) => {

        ev.preventDefault();

        const ContactDetails=ev.target;

        const { name , phon } = ContactDetails.elements;
        console.log (name.value,phon.value);
        addcontact(name.value,phon.value);

        name.value='';
        phon.value='';

    const container = document.querySelector('#contact_list_container');
    container.innerHTML = ''; 
    container.append(render()); 
});


    
    





