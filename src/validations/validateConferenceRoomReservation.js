import validator from 'validator'

const validateConferenceRoomReservation = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const {
    email,
    mobile,
    reservation_date,
    start_time,
    end_time,
    description,
    selectedPackage,
    selectedConferenceRoom,
    tnc,
    equipments,
    isRequest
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
  if (validator.isEmpty(reservation_date)) {
    errors.application_date = 'Please Select a Date'
  }
  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please Select start time'
  }

  if (validator.isEmpty(end_time)) {
    errors.end_time = 'Please Select an end time'
  }
  if (validator.isEmpty(selectedPackage.toString())) {
    errors.selectedPackage = 'Please Select an meeting package'
  }
  if (validator.isEmpty(selectedConferenceRoom.toString())) {
    errors.selectedConferenceRoom = 'Please Select an meeting package'
  }
  if (!equipments.length && isRequest) {
    errors.equipments = 'Please Select a number of Participants'
  }
  if (validator.isEmpty(description)) {
    errors.detail = 'Please enter your description.'
  } else if (!validator.isLength(description, { min: 1, max: 500 })) {
    errors.complaintDescriptionLength = 'Please enter min. 1 and max. 500 characters.'
  }

  if (validator.isEmpty(tnc.toString())) {
    errors.tnc = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateConferenceRoomReservation
