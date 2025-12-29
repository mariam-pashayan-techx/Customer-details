const form = document.getElementById("customerForm");
const hearAbout = document.getElementById("hearAbout");
const otherGroup = document.getElementById("otherGroup");
const otherInput = document.getElementById("otherInput");

// Input fields
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const street = document.getElementById("street");
const city = document.getElementById("city");
const state = document.getElementById("state");
const zip = document.getElementById("zip");
const phone = document.getElementById("phone");

// Groups
const nameGroup = document.getElementById("nameGroup");
const addressGroup = document.getElementById("addressGroup");
const phoneGroup = document.getElementById("phoneGroup");
const hearGroup = document.getElementById("hearGroup");

// Show "Other" field only if selected
hearAbout.addEventListener("change", () => {
  if (hearAbout.value === "Other") {
    otherGroup.classList.remove("hidden");
  } else {
    otherGroup.classList.add("hidden");
    otherInput.value = ""; 
    clearError(otherGroup);
  }
});

// Mutual exclusivity for checkboxes
const checkboxes = document.querySelectorAll('input[name="recommend"]');
checkboxes.forEach(cb => {
  cb.addEventListener("change", () => {
    checkboxes.forEach(o => o !== cb && (o.checked = false));
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  let hasError = false;
  let firstError = null;

  document.querySelectorAll(".form-group").forEach(clearError);

  function validate(group, condition) {
    if (condition) {
      showError(group, "This field is required.");
      hasError = true;
      if (!firstError) firstError = group;
    }
  }

  validate(nameGroup, !firstName.value.trim() || !lastName.value.trim());
  validate(addressGroup, !street.value.trim() || !city.value.trim() || !state.value.trim() || !zip.value.trim());
  validate(phoneGroup, !phone.value.trim());
  validate(hearGroup, !hearAbout.value);

  if (hearAbout.value === "Other") {
    validate(otherGroup, !otherInput.value.trim());
  }

  if (hasError) {
  firstError.scrollIntoView({ behavior: "smooth", block: "center" });
  return;
}
// ✅ Redirect to new page
  window.location.href = "success.html";
});

function showError(group, message) {
  group.classList.add("error");
  const msg = group.querySelector(".error-message");
  if (msg) msg.textContent = message;
}

function clearError(group) {
  group.classList.remove("error");
  const msg = group.querySelector(".error-message");
  if (msg) msg.textContent = "";
}