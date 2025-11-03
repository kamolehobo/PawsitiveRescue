// Volunteer Form Validation
const enquiryForm = document.getElementById('enquiryForm');
if(enquiryForm) {
    enquiryForm.addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('volName').value.trim();
        const email = document.getElementById('volEmail').value.trim();
        const phone = document.getElementById('volPhone').value.trim();
        const interest = document.getElementById('volInterest').value;

        if(!name || !email || !phone || !interest) {
            alert("Please fill out all fields.");
            return;
        }

        alert(`Thank you ${name}! Your volunteer registration for ${interest} has been received.`);
        enquiryForm.reset();
    });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('cName').value.trim();
        const email = document.getElementById('cEmail').value.trim();
        const subject = document.getElementById('cSubject').value.trim();
        const message = document.getElementById('cMessage').value.trim();

        if(!name || !email || !subject || !message) {
            alert("Please fill out all fields.");
            return;
        }

        alert(`Thank you ${name}! Your message has been sent successfully.`);
        contactForm.reset();
    });
}
