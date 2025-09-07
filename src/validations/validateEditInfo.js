import validator from 'validator'

const validateUpdatePersonalInfo = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { email, mobile } = data

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter an Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only Valid Email is allowed'
  }
  if (validator.isEmpty(mobile)) {
    errors.mobile = 'Please enter a contact number.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobileValid = 'Only valid contact number is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

const validateUpatePassword = (data) => {
  let errors = {}
  const { email, old_password, password, confirm_password } = data

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter an Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only Valid Email is allowed'
  }

  const passwordFormat =
    /^(?=.*[a-zA-Z0-9~!@#$%^?*&)])(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[~!@#$%^?*&)])[a-zA-Z0-9~!@#$%^?*&)]+$/
  if (validator.isEmpty(old_password)) {
    errors.old_password = 'Please enter Current Password' //'사용자는 비워둘 수 없습니다.'
  } else if (!passwordFormat.test(old_password)) {
    errors.passwordValid = 'Only valid Password is allowed' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(password)) {
    errors.password = 'Please enter new password' //'사용자는 비워둘 수 없습니다.'
  } else if (!passwordFormat.test(password)) {
    errors.passwordValid = 'Only valid Password is allowed' //'사용자는 비워둘 수 없습니다.'
  } else if (validator.equals(old_password, password)) {
    errors.confirm_passwordMatch = 'You have to entered different password'
  }
  if (validator.isEmpty(confirm_password)) {
    errors.confirm_password = 'Please confirm the password' //'사용자는 비워둘 수 없습니다.'
  } else if (!validator.equals(confirm_password, password)) {
    errors.confirm_passwordNotMatch = 'You have entered different password' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export { validateUpdatePersonalInfo, validateUpatePassword }
