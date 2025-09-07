import validator from 'validator'

const validateRequestCoolingHeating = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const {
    name,
    company_name,
    email,
    mobile,
    start_time,
    type,
    usage_hour,
    application_date,
    floors,
    description
  } = data

  if (validator.isEmpty(name)) {
    errors.name = 'Please enter your Name'
  } else if (!validator.isLength(name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }
  if (validator.isEmpty(company_name)) {
    errors.company_id = 'Please enter your Company name'
  }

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
  if (validator.isEmpty(application_date)) {
    errors.application_date = 'Please Select a Date'
  }
  if (!floors?.length) {
    errors.floors = 'Please Select a floors'
  }
  if (validator.isEmpty(type)) {
    errors.type = 'Please Select a type'
  }
  if (validator.isEmpty(start_time)) {
    errors.start_time = 'Please Select start time'
  }

  if (validator.isEmpty(usage_hour.toString())) {
    errors.usage_hour = 'Please Select an usage hour'
  }
  if (validator.isEmpty(description)) {
    errors.description = 'Please enter a description ( between 1 to 500 )'
  } else if (!validator.isLength(description, { min: 1, max: 500 })) {
    errors.complaintDescriptionLength = 'Please enter min. 1 and max. 500 characters.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateRequestCoolingHeating
