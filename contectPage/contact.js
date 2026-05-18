document.getElementById("submit-btn").onclick = function () {
  let name = document.getElementById("inp-name").value;
  let email = document.getElementById("inp-email").value;
  let phone = document.getElementById("inp-phone").value;
  let subject = document.getElementById("inp-subject").value;
  let message = document.getElementById("inp-message").value;

  if (name == "" || email == "" || phone == "" || message == "") {
    alert("Please fill all the fields.");
  } else if (email.includes("@") == false || email.includes(".") == false) {
    alert("Please enter a valid email.");
  } else {
    alert("Message sent! We will contact you within 6 hours.📞");
  }
};
