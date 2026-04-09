
import {saveToStorage,loadFromStorage } from "./storage-manager.js"

const contact_list=[ ];
const el={
    concat:document.querySelector('#contact_list_container'),
    printBtn:document.querySelector('#print-btn'),
    deleteBtn:document.querySelector('#delet-btn'),
    closeBtn:document.querySelector('#close-btn'),
   
}

export const  getContact = () => {
    const ct=loadFromStorage('MyContact');
    if(ct)
        return ct
    else 
        return contact_list;
;
}

export const setContact = (c) => {
    const ct = getContact();
    ct.push(c);
    saveToStorage('MyContact', ct)
}

export const addcontact=(name,phon) => {
    const newContact={
            name:name,
            phon:phon,
            id: Date.now(),
            category:"🏠"
        }
    setContact(newContact); 
}
// export const addcontact=(name,phon) => {
//     const newContact={
//             name:name,
//             phon:phon,
//             id: Date.now(),
//             category:"🏠"
//         }
//     contact_list.push(newContact); 
// }

 
export const render=() => {
    const Allcontact = document.createElement('div')
    Allcontact.id='Allcontact';
    const currentContat=getContact();
    for (const person of currentContat) {
        const contactDiv = document.createElement('div');
        contactDiv.classList.add('contactDiv');

        const contactName=document.createElement('p');
        contactName.textContent=`שם: ${person.name}`;

        const contactPhon=document.createElement('p');
        contactPhon.textContent=`טלפון: ${person.phon}`;

        const Category = document.createElement('p');
        Category.textContent=`קטגוריה: ${person.category}`;


        const label=document.createElement('label');
        label.htmlFor=`category-${person.id}`;
        label.textContent=`בחר קטגוריה : `

        const select= document.createElement('select');
        select.id=`category-${person.id}`;
        select.name='categories';

        const option=[
            {value:"🏠",text:'משפחה'},
            {value:"❤️",text:'חברים'},
            {value:"👜",text:'עבודה'},
        ];
        option.forEach(element => {
            const currentOp=document.createElement('option');
            currentOp.value = element.value;
            currentOp.textContent=`${element.text}`;
            select.append(currentOp);

            select.value=person.category
        });
    
        select.addEventListener('change',(ev)=> {
            person.category=ev.target.value
            Category.textContent=`קטגוריה: ${person.category}`; 

            updateCategory(person.id,person.category);
        }) 

        const link= document.createElement('a')
        link.classList.add('button')
        link.textContent=`show details`
        link.href=`contact-detail.html?id=${person.id}` 

        contactDiv.append(contactName,contactPhon,Category,select);
        Allcontact.append(contactDiv);          
          
    }
        console.log(Allcontact);


    return Allcontact;
};

/**
 * update cattegory by id and category
 * @param {Date} id 
 * @param {str} category 
 */
const updateCategory = (id,category) =>{
    const currentContact=getContact();
   const p = currentContact.find(p => p.id===id);
   if(p){
    p.category=category;
    saveToStorage('MyContact',currentContact)
   }
   else {
        console.error("Contact not found");
   }
}
/**
 * find person by id
 * @param {number} id 
 * @returns 
 */
export const findPersonById = (id) => {
     const currentContact=getContact();
     return currentContact.find(p => p.id===id)
}


el.printBtn.oclick = () => window.print;
el.closeBtn.oclick = () => window.close;
el.deleteBtn.addEventListener('click', () =>{
  saveToStorage('MyContact',"")
});





