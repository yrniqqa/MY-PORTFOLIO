export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateMessage(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";
  if (!data.email || !validateEmail(data.email))
    errors.email = "Please enter a valid email.";
  if (!data.message || data.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";
  return errors;
}
