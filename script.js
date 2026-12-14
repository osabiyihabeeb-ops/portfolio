// Load saved theme on page load
if (localStorage.getItem("theme") === "dark-mode") {
  document.body.classList.add("dark-mode");
}

// toggle button
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark-mode" : "light");
}


const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }
    // This is the part that sends to WhatsApp - YOU ARE MISSING THIS
  const myNumber = "2347078809786"; // <-- CHANGE THIS to YOUR WhatsApp number, no + , no spaces

  const text = `Hi Habeeb! 👋\n\nMy name is ${name}\nMy email is ${email}\n\nMessage: ${message}`;

  const whatsappLink = `https://wa.me/${myNumber}?text=${encodeURIComponent(text)}`;

  window.open(whatsappLink, "_blank");

  form.reset(); // Clear the form after sending
});

    alert('Thank you, '+ name +' Your message has been sent.');
    form.reset();
});

 document.getElementById("click").addEventListener('click', () => {
    document.getElementById("mail").innerText = "osabiyihabeeb@gmail.com";
});


 document.getElementById("clickBtn").addEventListener('click', () => {
    document.getElementById("email").innerText = "osabiyihabeeb@gmail.com";
});

document.getElementById("greetBtn").addEventListener('click', () => {
    document.getElementById("message").innerText = "Hello, How are you doing?!";
});





