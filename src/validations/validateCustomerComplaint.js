import validator from 'validator'

const validateCustomerComplaint = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/
  const { name, company_name, floor, email, mobile, type, title, description } = data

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
  // if (validator.isEmpty(floor)) {
  //   errors.floor = 'Please select a floor' //'사용자는 비워둘 수 없습니다.'
  // }
  // if (validator.isEmpty(type)) {
  //   errors.type = 'Please Select type of complaint'
  // }
  if (validator.isEmpty(title)) {
    errors.complaintTitle = 'Please enter the subject'
  } else if (!validator.isLength(title, { min: 1, max: 150 })) {
    errors.complaintTitleLength = 'Please enter input value of min. 1 and max. 150 characters.'
  }
  if (validator.isEmpty(description)) {
    errors.complaintDescription = 'Please enter your complaint.'
  } else if (!validator.isLength(description, { min: 1, max: 500 })) {
    errors.complaintDescriptionLength = 'Please enter min. 1 and max. 500 characters.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateCustomerComplaint
