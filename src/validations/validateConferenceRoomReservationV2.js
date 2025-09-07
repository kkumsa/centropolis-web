import validator from 'validator'

const validateConferenceRoomReservationV2 = (data) => {
  let errors = {}

  const contactFormat = /^010\d{4}\d{4}$/
  const {
    email,
    mobile,
    conference_room_id,
    start_date,
    end_date,
    start_time,
    end_time,
    description,
    payment_method,
    attendance,
    tnc,
    equipments
  } = data

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter your Email Address'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only vaild email id is applicable'
  }
  if (validator.isEmpty(mobile)) {
    errors.mobile = 'Please enter a contact no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobileValid = 'Only valid contact information is applicable' //'사용자는 비워둘 수 없습니다.'
  }
  if (conference_room_id === 0) {
    errors.conference_room_id = 'Please Select a Conference Room'
  }
  if (validator.isEmpty(start_date)) {
    errors.start_date = 'Please Select start date'
  }
  if (validator.isEmpty(end_date)) {
    errors.end_date = 'Please Select an end date'
  }
  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please Select start time'
  }
  if (validator.isEmpty(end_time)) {
    errors.end_time = 'Please Select an end time'
  }
  if (!equipments.length) {
    errors.equipments = 'Please Select a number of Participants'
  }
  if (validator.isEmpty(description)) {
    errors.purpose = 'Please enter your description.'
  }
  if (!attendance) {
    errors.attendees = 'Please enter the number of Attendees'
  }
  if (validator.isEmpty(payment_method)) {
    errors.payment_method = 'Please Select a payment_method.'
  }

  if (validator.isEmpty(tnc.toString())) {
    errors.tnc = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }
  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateConferenceRoomReservationV2
