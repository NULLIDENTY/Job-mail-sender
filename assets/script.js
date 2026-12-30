// Change these to your own details
const myName = "Your Name";
const myRole = "Web Developer Intern";
const mySkills = "HTML, CSS and basic JavaScript";
const myPhone = "Your phone number";

const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

// Runs when you tap "Create draft"
document.getElementById("draftBtn").onclick = function () {
  if (!email.value || !email.checkValidity()) {
    alert("Please enter a valid email address");
    return;
  }

  subject.value = "Application for " + myRole + " - " + myName;
  message.value =
`Dear Hiring Team,

I am writing to apply for a ${myRole} position at your company. My skills include ${mySkills}.

I have attached my resume. I would be glad to talk about how I can help your team.

Thank you for your time.

Regards,
${myName}
${myPhone}`;
};

// Runs when you tap "Open in mail app"
document.getElementById("sendBtn").onclick = function () {
  if (!email.value || !email.checkValidity() || !message.value) {
    alert("Enter a valid email and create a draft first");
    return;
  }

  window.location.href =
    "mailto:" + encodeURIComponent(email.value).replace("%40", "@") +
    "?subject=" + encodeURIComponent(subject.value) +
    "&body=" + encodeURIComponent(message.value);
};