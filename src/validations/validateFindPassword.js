import validator from 'validator'

const validateFindPassword = (data) => {
  let errors = {}

  const login_idFormat = /^(?!^[0-9])(?=.*[a-z0-9!@#$%^&*()._])[a-z0-9!@#$%^&*()._]{4,16}$/
  const { email, username } = data

  if (validator.isEmpty(username)) {
    errors.id = 'Please enter your ID'
  } else if (!login_idFormat.test(username)) {
    errors.idValid = 'Only valid ID is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter your Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only valid email is  applicable'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateFindPassword
