export function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

export function validateRequired(value) {
  return value.trim().length > 0;
}

export function validateLoginForm({ fullName, email, farmName, region }) {
  const errors = {};

  if (!validateRequired(fullName)) {
    errors.fullName = 'Full name is required';
  }
  if (!validateRequired(email)) {
    errors.email = 'Email address is required';
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (!validateRequired(farmName)) {
    errors.farmName = 'Farm name is required';
  }
  if (!validateRequired(region)) {
    errors.region = 'State or region is required';
  }

  return errors;
}

export function validateJournalForm({ title, date, crop, category, notes }) {
  const errors = {};

  if (!validateRequired(title)) {
    errors.title = 'Entry title is required';
  }
  if (!date) {
    errors.date = 'Date is required';
  }
  if (!validateRequired(crop)) {
    errors.crop = 'Crop is required';
  }
  if (!validateRequired(category)) {
    errors.category = 'Activity category is required';
  }
  if (!validateRequired(notes)) {
    errors.notes = 'Notes are required';
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
