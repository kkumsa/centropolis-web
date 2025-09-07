import validator from 'validator'

const validateInquiryEnterPassword = (data) => {
  let errors = {}

  const { password } = data

  if (validator.isEmpty(password)) {
    errors.password = 'Please Enter Password'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateInquiryEnterPassword
