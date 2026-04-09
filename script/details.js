import { findPersonById } from "./save-details";

const params = new URLSearchParams(location.search);

const id = +params.get('id');

const person = findPersonById(id);

document.titel=person.name
document.getElementById('pName').textContent=person.name;
document.getElementById('pPhone').textContent=person.phone;
document.getElementById('pCategory').textContent=person.Category;





