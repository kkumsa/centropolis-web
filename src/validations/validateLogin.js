import validator from 'validator'

const validateLogin = (data) => {
  let errors = {}
  const login_idFormat = /^(?!^[0-9])(?=.*[a-z0-9!@#$%^&*()._])[a-z0-9!@#$%^&*()._]{4,16}$/
  // const login_passwordFormat = /^(?=.*[a-zA-Z0-9~!@#$%^?*])(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[~!@#$%^?*])[a-zA-Z0-9~!@#$%^?*]+$/;

  const login_passwordFormat =
    /^(?=.*[a-zA-Z0-9~!@#$%^?*&)])(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[~!@#$%^?*&)])[a-zA-Z0-9~!@#$%^?*&)]+$/

  const { login_id, login_password } = data

  if (validator.isEmpty(login_id)) {
    errors.id = 'Please enter your ID' //'사용자는 비워둘 수 없습니다.'
  } else if (!login_idFormat.test(login_id)) {
    errors.idValid = 'Only Valid ID is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(login_password)) {
    errors.password = 'Please enter a Password' //'사용자는 비워둘 수 없습니다.'
  } else if (!login_passwordFormat.test(login_password)) {
    errors.passwordValid = 'Only valid Password is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateLogin
