


(function () {
  emailjs.init("Q5ZSMOYmxFIbRsUN8");
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_ol7f71n",
    "template_bsc8f74",
    this
  ).then(function () {
    alert("Message sent successfully!");
    document.getElementById("contact-form").reset();
  }, function (error) {
    alert("Failed to send message");
    console.log(error);
  });
});
