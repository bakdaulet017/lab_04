## Lab 4.1 – RegistrationForm

This project implements the **user registration form** from Lab 4.1 using React, controlled components, and synthetic events.

### Event handling and validation

- The `RegistrationForm` component uses `useState` for:
  - `name`, `email`, `age` field values
  - `nameError`, `emailError`, `ageError` validation messages
  - `success` flag to show the successful submission message
- Each input is a **controlled component** with the pattern `value={...}` + `onChange={(e) => ...}`.
- On each change:
  - The corresponding value is updated from `e.target.value`.
  - A field‑specific validation function (`validateName`, `validateEmail`, `validateAge`) is called and the related error state is updated.
- On submit:
  - The `handleSubmit` function calls `event.preventDefault()` on the synthetic event.
  - All three fields are validated again; if any error exists, error states are updated and submission is stopped.
  - If all fields are valid, the form:
    - Sets `success` to `true`
    - Clears all field values and error messages

### How to run

```bash
cd Lab_04/task1
npm install        # already done once, but safe to re-run
npm run dev
```

Then open the printed local dev URL in your browser to test the form.

