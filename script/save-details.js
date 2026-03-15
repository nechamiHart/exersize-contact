
const contact_list=[ ];
const el={
    concat:document.querySelector('#contact_list_container')
}


export const addcontact=(name,phon) => {
    const newContact={
            name:name,
            phon:phon,
            id: Date.now(),
            category:"🏠"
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
            // console.log(Allcontact);
            
            

        })

   
                // console.log(Allcontact);


        
        contactDiv.append(contactName,contactPhon,Category,select);
        Allcontact.append(contactDiv);  
          
    }
            console.log(Allcontact);


    return Allcontact;
};


