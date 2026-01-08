import { REGEX_PATTERNS, ERROR_MESSAGES } from './constants';

export const validateEmail = (email) => {
  if (!email) return ERROR_MESSAGES.REQUIRED_FIELD;
  if (!REGEX_PATTERNS.EMAIL.test(email)) return ERROR_MESSAGES.INVALID_EMAIL;
  return '';
};

export const validatePassword = (password) => {
  if (!password) return ERROR_MESSAGES.REQUIRED_FIELD;
  if (password.length < 8) return ERROR_MESSAGES.PASSWORD_MIN_LENGTH;
  return '';
};

export const validatePhone = (phone) => {
  if (!phone) return ERROR_MESSAGES.REQUIRED_FIELD;
  if (!REGEX_PATTERNS.PHONE.test(phone)) return ERROR_MESSAGES.INVALID_PHONE;
  return '';
};

export const validateZipCode = (zip) => {
  if (!zip) return ERROR_MESSAGES.REQUIRED_FIELD;
  if (!REGEX_PATTERNS.ZIP_CODE.test(zip)) return ERROR_MESSAGES.INVALID_ZIP;
  return '';
};

export const validateCreditCard = (cardNumber) => {
  if (!cardNumber) return ERROR_MESSAGES.REQUIRED_FIELD;
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!REGEX_PATTERNS.CREDIT_CARD.test(cleaned)) return ERROR_MESSAGES.INVALID_CARD;
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  
  if (sum % 10 !== 0) return ERROR_MESSAGES.INVALID_CARD;
  return '';
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || value.toString().trim() === '') {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateForm = (fields, values) => {
  const errors = {};
  
  fields.forEach(field => {
    const value = values[field.name];
    
    if (field.required && validateRequired(value, field.label)) {
      errors[field.name] = validateRequired(value, field.label);
    } else if (value) {
      switch (field.type) {
        case 'email':
          errors[field.name] = validateEmail(value);
          break;
        case 'password':
          errors[field.name] = validatePassword(value);
          break;
        case 'phone':
          errors[field.name] = validatePhone(value);
          break;
        case 'zipCode':
          errors[field.name] = validateZipCode(value);
          break;
        default:
          break;
      }
    }
  });
  
  return errors;
};