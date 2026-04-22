// ===== CLIENT CONFIG =====
const CLIENT = {
  name: "Padmane Technologies",
  description: "Helping businesses grow digitally",
  logo: "Logo.png",

  googleReview: "https://g.page/r/CTkI_RJ35xb2EBM/review",
  googleProfile: "https://share.google/HMZNawufGUMMsYSvZ",
  whatsapp: "https://wa.me/918624860944",
  instagram: "https://www.instagram.com/?hl=en",
  facebook: "https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2F",

  formBase: "https://docs.google.com/forms/d/e/1FAIpQLScgYs3_Oxm9NUwCrxwBQq1ex_lB6TP6ErBL5qfyOwRkLZWYJQ/viewform?usp=publish-editor"
};

// LOAD CLIENT DATA
function loadClientData() {
  document.getElementById("logo").src = CLIENT.logo;
  document.getElementById("businessName").innerText = CLIENT.name;
  document.getElementById("businessDesc").innerText = CLIENT.description;

  document.getElementById("googleProfile").href = CLIENT.googleProfile;
  document.getElementById("whatsapp").href = CLIENT.whatsapp;
  document.getElementById("instagram").href = CLIENT.instagram;
  document.getElementById("facebook").href = CLIENT.facebook;
}

loadClientData();

// TOGGLE LINKS
function toggleMore() {
  document.getElementById("moreSection").classList.toggle("hidden");
}

// RATING FLOW
function handleRating(rating) {
  document.getElementById("main").classList.add("hidden");

  if (rating >= 4) {
    document.getElementById("positive").classList.remove("hidden");
  } else {
    document.getElementById("negative").classList.remove("hidden");
  }
}

// GOOGLE REDIRECT
function goToGoogle() {
  window.location.href = CLIENT.googleReview;
}

// FORM SUBMIT
function submitFeedback() {
  const name = document.getElementById("name").value;
  const feedback = document.getElementById("feedback").value;
  const phone = document.getElementById("phone").value;

  const url =
    CLIENT.formBase +
    "?usp=pp_url&entry.688608593=" + encodeURIComponent(name) +
    "&entry.182278438=" + encodeURIComponent(feedback) +
    "&entry.1666836294=" + encodeURIComponent(phone);

  window.location.href = url;
}