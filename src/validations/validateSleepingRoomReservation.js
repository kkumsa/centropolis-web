import validator from 'validator'

const validateSleepingRoomReservation = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const { email, mobile, reservation_date, start_time, usage_time, seat, tnc } = data

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter your Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only vaild email id is applicable'
  }

  if (validator.isEmpty(mobile)) {
    errors.mobile = 'Please enter a contact no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobileValid = 'Only valid contact information is applicable' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(reservation_date.toString())) {
    errors.application_date = 'Please Select a Date'
  }

  if (validator.isEmpty(seat.toString())) {
    errors.seat = 'Please Select a Seat'
  }

  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please Select start time'
  }

  if (validator.isEmpty(usage_time.toString())) {
    errors.usageTime = 'Please Select an end time'
  }

  if (validator.isEmpty(tnc)) {
    errors.tnc = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateSleepingRoomReservation
