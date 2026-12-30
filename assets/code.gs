// ===== Change these =====
const CV_FILE_ID = "https://drive.google.com/file/d/1qku0KHDwkmKgScsdQjXoX-UBwKTnaf6P/view?usp=sharing";
const MY_NAME = "subhayan";

// Shows the page
function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Job Mail Drafter")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// Run this once from the editor to give permission and check your CV
function testSetup() {
  Logger.log("Found CV: " + DriveApp.getFileById(CV_FILE_ID).getName());
  Logger.log("Emails you can still send today: " + MailApp.getRemainingDailyQuota());
  GmailApp.getAliases(); // asks for Gmail permission
}

// Sends the mail with your CV attached
function sendMail(to, subject, message) {
  to = to.trim();
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to)) {
    throw new Error("Enter one valid email address");
  }

  const cv = DriveApp.getFileById(CV_FILE_ID).getBlob();

  GmailApp.sendEmail(to, subject, message, {
    attachments: [cv],
    name: MY_NAME
  });

  return "Sent to " + to;
}