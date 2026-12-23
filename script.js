// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});


// =================================
// 2. LOAD SAVED LEADS
// =================================

let leads = JSON.parse(localStorage.getItem("leadflowLeads")) || [];


// =================================
// // =================================
// 3. DISPLAY LEADS IN DASHBOARD
// =================================

const leadsTable = document.getElementById("leadsTable");

function displayLeads(data = leads) {

    leadsTable.innerHTML = "";

    if (data.length === 0) {

        leadsTable.innerHTML = `
            <tr>
                <td colspan="6">No leads available yet.</td>
            </tr>
        `;

        return;
    }

    data.forEach(function (lead) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.company || "Not provided"}</td>
            <td>${lead.service}</td>
        `;

        // STATUS COLUMN

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        statusSelect.innerHTML = `
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
        `;

        statusSelect.value = lead.status || "New";

        statusSelect.addEventListener("change", function () {

            lead.status = statusSelect.value;

            saveLeads();

        });

        statusCell.appendChild(statusSelect);

        row.appendChild(statusCell);

        // DELETE BUTTON

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {

            deleteLead(lead.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        leadsTable.appendChild(row);

    });

}
// =================================
// 4. SAVE LEADS
// =================================

function saveLeads() {

    localStorage.setItem("leadflowLeads", JSON.stringify(leads));

    displayLeads();

    updateDashboard();

}


// =================================
// 5. CONTACT FORM SUBMISSION
// =================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const company = document.getElementById("company").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !service) {

        formMessage.textContent = "Please complete all required fields.";

        return;
    }

    const phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (!phonePattern.test(phone)) {

        formMessage.textContent = "Please enter a valid phone number.";

        return;
    }

    const newLead = {

    id: Date.now(),

    name: name,

    email: email,

    phone: phone,

    company: company,

    service: service,

    message: message,

    status: "New",

    date: new Date().toLocaleDateString()

};
    leads.push(newLead);

    saveLeads();

    formMessage.textContent =
        "Thank you, " + name + "! Your enquiry has been added.";

    contactForm.reset();

});


// =================================
// 6. DELETE LEADS
// =================================

function deleteLead(id) {

    leads = leads.filter(function (lead) {
        return lead.id !== id;
    });

    saveLeads();

}


// =================================
// // =================================
// 7. SEARCH LEADS
// =================================

const searchLead = document.getElementById("searchLead");

searchLead.addEventListener("input", function () {

    const searchValue = searchLead.value.toLowerCase();

    const filteredLeads = leads.filter(function (lead) {

        return (
            lead.name.toLowerCase().includes(searchValue) ||
            lead.email.toLowerCase().includes(searchValue) ||
            lead.service.toLowerCase().includes(searchValue) ||
            (lead.company || "").toLowerCase().includes(searchValue)
        );

    });

    displayLeads(filteredLeads);

});


// =================================
// 8. UPDATE DASHBOARD
// =================================

function updateDashboard() {

    const totalLeads = document.getElementById("totalLeads");

    if (totalLeads) {
        totalLeads.textContent = leads.length;
    }

}


// =================================
// 9. INITIALIZE DASHBOARD
// =================================

displayLeads();

updateDashboard();

console.log("LeadFlow Dashboard is running!");