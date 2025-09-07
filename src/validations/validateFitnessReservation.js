import validator from 'validator'

const validateFitnessReservation = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { email, mobile, reservation_date, usage_hours, start_time, seat } = data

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
    errors.mobile = 'Please enter a contact number' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobileValid = 'Only valid contact number is allowed' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(reservation_date)) {
    errors.application_date = 'Please select correct date of use'
  }

  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please select start time'
  }
  if (validator.isEmpty(usage_hours.toString())) {
    errors.usageTime = 'Please select usage time'
  }
  if (validator.isEmpty(seat.toString())) {
    errors.seat = 'Please select a seat'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateFitnessReservation
