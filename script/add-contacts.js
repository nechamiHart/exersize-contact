const contact_list=[ ];


const el= {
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

        const newContact={
            name:name.value,
            phon:phon.value
        }

        contact_list.push(newContact);

        name.value=' ';
        phon.value=' ';






        


})
    
    





