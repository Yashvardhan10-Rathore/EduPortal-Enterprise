export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 8
}

export const validateName = (name) => {
  return name.trim().length >= 2
}

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

export const validateForm = (formData, rules) => {
  const errors = {}

  Object.keys(rules).forEach((field) => {
    const rule = rules[field]
    const value = formData[field]

    if (rule.required && (!value || value.trim() === '')) {
      errors[field] = `${rule.label} is required`
    } else if (rule.type === 'email' && value && !validateEmail(value)) {
      errors[field] = 'Please enter a valid email address'
    } else if (rule.type === 'password' && value && !validatePassword(value)) {
      errors[field] = 'Password must be at least 8 characters'
    } else if (rule.type === 'name' && value && !validateName(value)) {
      errors[field] = 'Name must be at least 2 characters'
    } else if (rule.type === 'phone' && value && !validatePhone(value)) {
      errors[field] = 'Please enter a valid phone number'
    } else if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = `${rule.label} must be at least ${rule.minLength} characters`
    } else if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = `${rule.label} must not exceed ${rule.maxLength} characters`
    }
  })

  return errors
}
