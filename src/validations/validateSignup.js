// {
//     "company_id": 1,
//     "floor": ''
//     "ip_address":"49.37.8.118",
//     "name":"Saikat Paria",
//     "email":"saikat@han.co",
//     "mobile":"78629905051",
//     "username":"saikat20",
//     "gender":"m",
//     "password":"Saikat@20",
//     "confirm_password":"Saikat@20",
//     "platform":"web"
// }
import validator from 'validator'

const validateSignup = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const userNameFormat = /^(?!^[0-9])(?=.*[a-z0-9!@#$%^&*()._])[a-z0-9!@#$%^&*()._]{4,16}$/
  const passwordFormat =
    /^(?=.*[a-zA-Z0-9~!@#$%^?*&)])(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[~!@#$%^?*&)])[a-zA-Z0-9~!@#$%^?*&)]+$/
  // const passwordFormat = /^(?=.*[a-zA-Z0-9~!@#$%^?*])(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z])(?=.*[~!@#$%^?*])[a-zA-Z0-9~!@#$%^?*]+$/;

  const { company_id, floor, name, email, mobile, username, gender, password, confirm_password } =
    data

  const { isAgree, isVerified } = otherValidation

  if (validator.isEmpty(isAgree.toString())) {
    errors.isAgree = 'Please consent to collect and use of personal information' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(company_id.toString())) {
    errors.company_id = 'Please select a Company' //'사용자는 비워둘 수 없습니다.' chetany, chtany123
  }
  if (validator.isEmpty(floor)) {
    errors.floor = 'Please select a floor' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(name)) {
    errors.name = 'Please enter a Name' //'사용자는 비워둘 수 없습니다.'
  } else if (!validator.isLength(name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }
  if (validator.isEmpty(username)) {
    errors.id = 'Please enter your ID' //'사용자는 비워둘 수 없습니다.'
  } else if (!userNameFormat.test(username)) {
    errors.idValid = 'Only valid ID is allowed' //'사용자는 비워둘 수 없습니다.'
  } else if (validator.isEmpty(isVerified.toString())) {
    errors.isVerified = 'Your ID is not verified' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(password)) {
    errors.password = 'Please enter a Password' //'사용자는 비워둘 수 없습니다.'
  } else if (!passwordFormat.test(password)) {
    errors.passwordValid = 'Only valid Password is allowed' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(confirm_password)) {
    errors.confirm_password = 'Please confirm the password' //'사용자는 비워둘 수 없습니다.'
  } else if (!validator.equals(confirm_password, password)) {
    errors.confirm_passwordNotMatch = 'You have entered different password' //'사용자는 비워둘 수 없습니다.'
  }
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
  if (validator.isEmpty(gender)) {
    errors.gender = 'Please select a Gender' //'사용자는 비워둘 수 없습니다.'
  }
  // if (validator.isEmpty(ip_address)) {
  //     errors.ip_address = 'ip address is not captured'
  // }
  // if (validator.isEmpty(platform)) {
  //     errors.platform = 'platform is not captured' //'사용자는 비워둘 수 없습니다.'
  // }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

const validateUsername = (data) => {
  let errors = {}
  const userNameFormat = /^(?!^[0-9])(?=.*[a-z0-9!@#$%^&*()._])[a-z0-9!@#$%^&*()._]{4,16}$/
  const { username } = data
  if (validator.isEmpty(username)) {
    errors.id = 'id is required' //'사용자는 비워둘 수 없습니다.'
  } else if (!userNameFormat.test(username)) {
    errors.idValid = 'Only Valid id is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export { validateSignup, validateUsername }
