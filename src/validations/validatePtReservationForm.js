// {
//     "email":"saikatp@han.com", //required
//     "mobile":"98654321445", //required
//     "reservation_date":"2023-04-15", //required
//     "start_time":"06:30", //required
//     "end_time":"07:30", //required
// }

import validator from 'validator'

const validatePtReservationForm = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { email, mobile, reservation_date, usage_time } = data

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
  if (validator.isEmpty(reservation_date)) {
    errors.application_date = 'Please select reservation date'
  }
  if (validator.isEmpty(usage_time)) {
    errors.usageTime = 'Please select usage time'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validatePtReservationForm
