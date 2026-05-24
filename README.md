# Form Validation Practice

This is a simple form validation exercise built with HTML, CSS, and JavaScript using the Constraint Validation API and regular expressions.

---

## What I Learned

In this exercise, I learned how form validation works in real-world web development.

### Constraint Validation API

- How the browser tracks field validity automatically
- Using `setCustomValidity()` to define custom error messages
- Understanding that:
  - `""` means the field is valid
  - any message means the field is invalid
- Using `checkValidity()` to check all fields in a form
- Using `reportValidity()` to show validation errors to the user

---

### Real-Time Validation

- Validating fields while the user types (`input` event)
- Validating when selection changes (`change` event)
- Updating validation dynamically instead of only on submit

---

### Regular Expressions (RegExp)

- Using regex to validate:
  - email format
  - password strength
  - postal codes
- Understanding how patterns define input rules

---

### Form Behavior

- How form submission is blocked when fields are invalid
- How validation state is stored inside the browser
- How all fields are checked together using `form.checkValidity()`

---

### Key Concepts

- Event-driven programming
- DOM manipulation
- Reusable validation functions
- Cross-field validation (e.g., password confirmation)

---

## Summary

This exercise helped me understand how real-world form validation works using both JavaScript logic and built-in browser validation tools.
