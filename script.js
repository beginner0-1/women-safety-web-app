// ======================================
// CONTACT SECTION LOGIC
// ======================================

const contactsBtn = document.getElementById("contactsBtn");
const addSection = document.getElementById("addSection");
const viewSection = document.getElementById("viewSection");
const savedList = document.getElementById("savedList");

// Hide sections on load
window.addEventListener("load", function () {
    addSection.style.display = "none";
    viewSection.style.display = "none";

    // Load saved emergency message (for settings)
    const savedMessage = localStorage.getItem("emergencyMessage");
    if (savedMessage && document.getElementById("customMessage")) {
        document.getElementById("customMessage").value = savedMessage;
    }
});

// ======================================
// CONTACT BUTTON CLICK
// ======================================

contactsBtn.addEventListener("click", () => {

    let savedContacts = JSON.parse(localStorage.getItem("contacts"));

    if (!savedContacts || savedContacts.length === 0) {
        addSection.style.display = "block";
        viewSection.style.display = "none";
    } else {
        showSavedContacts(savedContacts);
        viewSection.style.display = "block";
        addSection.style.display = "none";
    }

});

// ======================================
// SAVE CONTACTS
// ======================================

function saveContacts() {

    const contacts = [
        contact1.value,
        contact2.value,
        contact3.value,
        contact4.value,
        contact5.value
    ];

    localStorage.setItem("contacts", JSON.stringify(contacts)); // FIXED case

    displayContacts();
}

function displayContacts() {

    savedList.innerHTML = "";

    const contacts = JSON.parse(localStorage.getItem("contacts"));

    contacts.forEach((number) => {
        if (number.trim() !== "") {
            savedList.innerHTML += `
                <div class="small-contact-box">
                    ${number}
                </div>
            `;
        }
    });

    addSection.style.display = "none";
    viewSection.style.display = "block";
}

// ======================================
// SHOW SAVED CONTACTS
// ======================================

function showSavedContacts(contacts) {

    savedList.innerHTML = "";

    contacts.forEach((number) => {
        if (number.trim() !== "") {
            savedList.innerHTML += `
                <div class="small-contact-box">
                    ${number}
                </div>
            `;
        }
    });
}

// ======================================
// UPDATE CONTACTS
// ======================================

function updateContacts() {

    let savedContacts = JSON.parse(localStorage.getItem("contacts"));

    if (savedContacts) {
        for (let i = 0; i < savedContacts.length; i++) {
            document.getElementById("contact" + (i + 1)).value = savedContacts[i];
        }
    }

    viewSection.style.display = "none";
    addSection.style.display = "block";
}

// ======================================
// SOS BUTTON LOGIC
// ======================================

const button = document.getElementById("sosButton");
const statusEn = document.getElementById("statusEn");
const statusHi = document.getElementById("statusHi");

button.addEventListener("click", () => {

    let savedContacts = JSON.parse(localStorage.getItem("contacts"));

    if (!savedContacts || savedContacts.length === 0) {
        alert("No emergency contacts found!");
        return;
    }

    button.style.background = "orange";
    statusEn.innerText = "Getting your location and sending alert...";
    statusHi.innerText = "आपकी लोकेशन ली जा रही है...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            // Get custom message
            let customMsg = localStorage.getItem("emergencyMessage");

            if (!customMsg) {
                customMsg = "Help! I am in danger.";
            }

            let finalMessage = customMsg +
                "\nLocation: https://www.google.com/maps?q=" +
                latitude + "," + longitude;
// Filter valid contacts
let phoneNumbers = savedContacts
    .filter(num => num.trim() !== "")
    .join(",");

// Open SMS app with contacts and message
window.location.href =
    `sms:${phoneNumbers}?body=${encodeURIComponent(finalMessage)}`;
            
            setTimeout(() => {
                button.style.background = "green";
                statusEn.innerText = "Alert Sent Successfully!";
                statusHi.innerText = "अलर्ट सफलतापूर्वक भेज दिया गया।";
            }, 2000);
        },

        function (error) {

            let message = "";

            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = "Location permission denied. Please allow access in browser settings.";
                    break;

                case error.POSITION_UNAVAILABLE:
                    message = "Location information unavailable.";
                    break;

                case error.TIMEOUT:
                    message = "Location request timed out.";
                    break;

                default:
                    message = "Unknown location error.";
                    break;
            }

            statusEn.innerText = message;
            statusHi.innerText = "लोकेशन प्राप्त करने में समस्या हुई।";
            button.style.background = "#c31432";
        }

    );

});

// ======================================
// SETTINGS SECTION LOGIC
// ======================================

const settingsSection = document.getElementById("settingsSection");
const settingsOptions = document.getElementById("settingsOptions");
const aboutSection = document.getElementById("aboutSection");
const updateSection = document.getElementById("updateSection");

// Open Settings
document.querySelector('.nav-links li:last-child a')
.addEventListener("click", function(e){
    e.preventDefault();
    settingsSection.style.display = "block";
});

// Show About
function openAbout() {
    settingsOptions.style.display = "none";
    aboutSection.style.display = "block";
}

// Show Update Message
function openUpdate() {
    settingsOptions.style.display = "none";
    updateSection.style.display = "block";
}

// Go Back
function goBack() {
    aboutSection.style.display = "none";
    updateSection.style.display = "none";
    settingsOptions.style.display = "block";
}

// Save Message
function saveMessage() {
    let message = document.getElementById("customMessage").value.trim();

    if (message === "") {
        alert("Message cannot be empty.");
        return;
    }

    localStorage.setItem("emergencyMessage", message);
    alert("Message updated successfully!");
}

// ======================================
// LOGOUT (OPTIONAL)
// ======================================

function logout() {
    localStorage.clear();
    alert("Logged out successfully");
}

// ======================================
// HOME BUTTON REFRESH
// ======================================

const homeLink = document.getElementById("homeLink");

homeLink.addEventListener("click", function(e) {
    e.preventDefault();   // stop default #
    location.reload();    // refresh page
});
function goAbout() {
    window.location.href = "about.html";
}
// ======================================
// LOCATION BUTTON - OPEN IN GOOGLE MAPS
// ======================================

const locationLink = document.getElementById("locationLink");

locationLink.addEventListener("click", function (e) {
    e.preventDefault();

    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            // Open Google Maps with current location
            window.open(
                `https://www.google.com/maps?q=${latitude},${longitude}`,
                "_blank"
            );

        },

        function (error) {

            let message = "";

            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = "Location permission denied.";
                    break;

                case error.POSITION_UNAVAILABLE:
                    message = "Location information unavailable.";
                    break;

                case error.TIMEOUT:
                    message = "Location request timed out.";
                    break;

                default:
                    message = "Unknown location error.";
                    break;
            }

            alert(message);
        }

    );
});
if (!/Mobi|Android/i.test(navigator.userAgent)) {
    alert("SMS sending works only on mobile devices.");
}