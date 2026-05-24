const email = document.querySelector("#email");
const countrySelect = document.querySelector("#country");
const postalCode = document.querySelector("#postalCode");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const form = document.querySelector("#form");

const emailRegExp = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)*$/i;
const isValidEmail = () => {
  const validity = email.value.length !== 0 && emailRegExp.test(email.value);
  return validity;
};

const setValidation = (field, isValid, message) => {
  if (isValid) {
    field.setCustomValidity("");
  } else {
    field.setCustomValidity(message);
  }
};

const handleEmailInput = () => {
  const isValid = isValidEmail();

  setValidation(
    email,
    isValid,
    "Please enter a valid email address (e.g. name@example.com)",
  );
};

const checkPostalCode = () => {
  const constraints = {
    ch: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    fr: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    de: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    nl: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };

  const country = countrySelect.value;
  const constraint = new RegExp(constraints[country][0], "");

  if (constraint.test(postalCode.value)) {
    postalCode.setCustomValidity("");
  } else {
    postalCode.setCustomValidity(constraints[country][1]);
    postalCode.reportValidity();
  }
};

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const isValidPassword = () => {
  const validity = passwordPattern.test(password.value);
  return validity;
};

const handlePasswordInput = () => {
  const isValid = isValidPassword();

  setValidation(
    password,
    isValid,
    "Password must include uppercase, lowercase, number, and be at least 8 characters long",
  );
};

const isMatchedPassword = () => {
  const match = password.value === confirmPassword.value;
  return match;
};

const handleConfirmPassword = () => {
  const match = isMatchedPassword();

  setValidation(confirmPassword, match, "Password is not match");
};
countrySelect.addEventListener("change", checkPostalCode);
postalCode.addEventListener("input", checkPostalCode);
email.addEventListener("input", handleEmailInput);
password.addEventListener("input", handlePasswordInput);
confirmPassword.addEventListener("input", handleConfirmPassword);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  handleEmailInput();
  checkPostalCode();
  handlePasswordInput();
  handleConfirmPassword();

  if (form.checkValidity()) {
    alert("Submit success");
  } else {
    form.reportValidity();
  }
});
