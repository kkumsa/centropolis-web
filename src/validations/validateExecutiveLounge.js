// {
// 	"email":"saikatp@han.com", //required
//   "mobile":"98654321445", //required
//   "reservation_date":"2023-04-12", //required
//   "start_time":"15:00", //required
//   "end_time":"16:00", //required
//   "type":"manual",//required
//   "price":"3150000" //required
// }

import validator from 'validator'

const validateExecutiveLounge = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const {
    email,
    mobile,
    start_time,
    end_time,
    reservation_date,
    type,
    purpose,
    no_of_participants,
    payment_method,
    equipments,
    isRequest
  } = data

  const { isAgree } = otherValidation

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
  if (validator.isEmpty(reservation_date)) {
    errors.application_date = 'Please Select a Date'
  }
  if (validator.isEmpty(type)) {
    errors.usageTime = 'Please Select a usage time'
  }
  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please Select start time'
  }

  if (validator.isEmpty(end_time)) {
    errors.end_time = 'Please Select an end time'
  }

  if (validator.isEmpty(purpose)) {
    errors.purpose = 'Please Select a usage time'
  }

  if (validator.isEmpty(no_of_participants)) {
    errors.no_of_participants = 'Please Select a number of Participants'
  }
  if (!equipments.length && isRequest) {
    errors.equipments = 'Please Select a equipments'
  }

  if (validator.isEmpty(payment_method)) {
    errors.payment_method = 'Please Select a payment method'
  }

  if (validator.isEmpty(isAgree.toString())) {
    errors.tnc = 'Please agree terms and condition' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateExecutiveLounge
