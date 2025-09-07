// {
// 	"email":"saikatp@han.com",  //required
//   "mobile":98654321445, //required
//   "start_date":"2023-04-20", //required
//   "used_months":1/3/12, //required
// }

import validator from 'validator'

const validatePaidLockerReservation = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { email, mobile, start_date, used_months } = data

  const { isAgree } = otherValidation

  if (validator.isEmpty(isAgree.toString())) {
    errors.isAgree = 'Please agree Terms and Conditions'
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
  if (validator.isEmpty(start_date)) {
    errors.application_date = 'Please select start date'
  }

  if (validator.isEmpty(used_months.toString())) {
    errors.usageTime = 'Please select usage duration in month'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validatePaidLockerReservation
