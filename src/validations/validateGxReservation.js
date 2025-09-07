import validator from 'validator'

const validateGxReservation = (data) => {
  let errors = {}

  const { reservation_date, start_time, className, classId, tnc } = data
  if (validator.isEmpty(reservation_date.toString())) {
    errors.reservation_date = 'Please Select a Date'
  }
  if (validator.isEmpty(className.toString())) {
    errors.className = 'Please Select a Program'
  }
  if (validator.isEmpty(classId.toString())) {
    errors.classId = 'Please Select a Program'
  }
  if (validator.isEmpty(start_time.toString())) {
    errors.start_time = 'Please Select a Time'
  }
  if (validator.isEmpty(tnc)) {
    errors.tnc = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateGxReservation
