import validator from 'validator'

const validateFindId = (data) => {
  let errors = {}

  const { email } = data

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter your email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only valid email is allowed'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateFindId
