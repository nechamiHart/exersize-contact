
const contact_list=[ ];
const el={
    concat:document.querySelector('#contact_list_container')
}


export const addcontact=(name,phon) => {
    const newContact={
            name:name,
            phon:phon,
            id: Date.now()
        }
    contact_list.push(newContact);
}


export const render=() => {
    const Allcontact = document.createElement('div')
    Allcontact.id='Allcontact';
    for (const person of contact_list) {
        const contactDiv = document.createElement('div');
        contactDiv.classList.add('contactDiv');

        const contactName=document.createElement('p');
        contactName.textContent=`שם: ${person.name}`;

        const contactPhon=document.createElement('p');
        contactPhon.textContent=`טלפון: ${person.phon}`;

        contactDiv.append(contactName,contactPhon);
        Allcontact.append(contactDiv);  
          
    }
            console.log(Allcontact);


    return Allcontact;
};


