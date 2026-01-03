let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const search = document.getElementById("search");

function displayContacts(data = contacts) {
    contactList.innerHTML = "";
    data.forEach((contact, index) => {
        contactList.innerHTML += `
        <tr>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email}</td>
            <td>
                <button onclick="deleteContact(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    contacts.push({ name, phone, email });
    localStorage.setItem("contacts", JSON.stringify(contacts));

    contactForm.reset();
    displayContacts();
});

function deleteContact(index) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts();
}

search.addEventListener("keyup", function() {
    const value = search.value.toLowerCase();
    const filtered = contacts.filter(c =>
        c.name.toLowerCase().includes(value) ||
        c.phone.includes(value)
    );
    displayContacts(filtered);
});

displayContacts();
