export function sanitize(value) {
  return value
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

export function sanitizePhone(value) {
  return value.replace(/[^0-9+\-() ]/g, '').trim();
}

export function sanitizeEmail(value) {
  return value.replace(/[<>"'`;]/g, '').trim();
}

export function validateName(name) {
  const cleaned = sanitize(name);
  if (!cleaned) return 'Name is required';
  if (cleaned.length < 2) return 'Name must be at least 2 characters';
  if (cleaned.length > 100) return 'Name is too long';
  if (!/^[a-zA-ZÀ-ÿ\s'\-\.]+$/.test(cleaned)) return 'Name contains invalid characters';
  return '';
}

export function validatePhone(phone) {
  const cleaned = sanitizePhone(phone);
  if (!cleaned) return 'Phone number is required';
  const digitsOnly = cleaned.replace(/[^0-9]/g, '');
  if (digitsOnly.length < 7) return 'Phone number is too short';
  if (digitsOnly.length > 15) return 'Phone number is too long';
  return '';
}

export function validateEmail(email) {
  const cleaned = sanitizeEmail(email);
  if (!cleaned) return '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) return 'Enter a valid email address';
  if (cleaned.length > 254) return 'Email is too long';
  return '';
}

export function validateDates(checkin, checkout) {
  const errors = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!checkin) {
    errors.checkin = 'Check-in date is required';
  } else if (new Date(checkin) < today) {
    errors.checkin = 'Check-in cannot be in the past';
  }

  if (!checkout) {
    errors.checkout = 'Check-out date is required';
  } else if (checkin && checkout && checkout <= checkin) {
    errors.checkout = 'Check-out must be after check-in';
  }

  return errors;
}

export function validateRequests(text) {
  const cleaned = sanitize(text);
  if (cleaned.length > 500) return 'Please keep requests under 500 characters';
  return '';
}

export function sanitizeForm(form) {
  const sanitized = { ...form };
  if (sanitized.name) sanitized.name = sanitize(sanitized.name);
  if (sanitized.phone) sanitized.phone = sanitizePhone(sanitized.phone);
  if (sanitized.email) sanitized.email = sanitizeEmail(sanitized.email);
  if (sanitized.requests) sanitized.requests = sanitize(sanitized.requests);
  return sanitized;
}
