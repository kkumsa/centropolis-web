import validator from 'validator'

const validateCreateInquiryAdd = (data) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { name, email, mobile, title, description, tnc } = data

  if (validator.isEmpty(tnc.toString())) {
    errors.tnc = 'Please agree Terms and Conditions' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(name)) {
    errors.name = 'Please Enter Name'
  }

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter an Email'
  } else if (!validator.isEmail(email)) {
    errors.email = 'Only Valid Email is allowed'
  }

  if (validator.isEmpty(mobile)) {
    errors.mobile = 'Please enter a mobile no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(mobile)) {
    errors.mobile = 'Only valid mobile no. is allowed' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(title)) {
    errors.title = 'Please Enter Title'
  }

  if (validator.isEmpty(description)) {
    errors.description = 'Please Enter Description'
  }

  //if (validator.isEmpty(password)) {
  //    errors.password = 'Please Enter Password';
  //}

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateCreateInquiryAdd
