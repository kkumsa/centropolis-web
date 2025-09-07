import validator from 'validator'

const validateVisitorInquiry = (data) => {
  let errors = {}
  const contactFormat = /^010-\d{4}-\d{4}$/
  const { visitor_name, visitor_email, visitor_contact } = data

  if (validator.isEmpty(visitor_name)) {
    errors.visitor_name = 'Please enter your Name'
  } else if (!validator.isLength(visitor_name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }

  if (validator.isEmpty(visitor_email)) {
    errors.email = 'Please enter your Email'
  } else if (!validator.isEmail(visitor_email)) {
    errors.emailValid = 'Only valid email id is applicable'
  }

  if (validator.isEmpty(visitor_contact)) {
    errors.mobile = 'Please enter a contact no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(visitor_contact)) {
    errors.mobileValid = 'Only valid mobile no. is allowed' //'사용자는 비워둘 수 없습니다.'
  }
  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateVisitorInquiry
