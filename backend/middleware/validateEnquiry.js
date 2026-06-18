const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts numbers with optional country code, spaces, dashes or parentheses,
// requiring at least 7 digits overall (loose on purpose — real-world phone
// formats vary a lot across countries).
const PHONE_DIGITS_REGEX = /\d/g;

/**
 * Validates the incoming registration payload before it reaches the
 * controller. Keeping this as its own middleware (rather than inline in
 * the controller) keeps the controller focused on "what happens on
 * success" and makes the validation rules independently testable/reusable.
 */
function validateEnquiry(req, res, next) {
  const errors = {};
  const { name, email, phone } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email || typeof email !== 'string' || !email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!phone || typeof phone !== 'string' || !phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else {
    const digitCount = (phone.match(PHONE_DIGITS_REGEX) || []).length;
    if (digitCount < 7 || digitCount > 15) {
      errors.phone = 'Enter a valid phone number.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please fix the errors below and try again.',
      errors,
    });
  }

  next();
}

module.exports = validateEnquiry;
