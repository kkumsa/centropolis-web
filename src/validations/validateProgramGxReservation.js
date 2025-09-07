// {
// 	"program_id":1, //required
//   "email":"chetany@divii.com", //required
//   "mobile":"08979639676" //required
// }

import validator from 'validator'

const validateProgramGxReservation = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { email, mobile } = data

  const { isAgree } = otherValidation

  if (validator.isEmpty(isAgree.toString())) {
    errors.isAgree = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter an Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only Valid Email is allowed'
  }
  if (validator.isEmpty(mobile)) {
    errors.mobile = 'Please enter a mobile no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobileValid = 'Only valid mobile no. is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateProgramGxReservation
