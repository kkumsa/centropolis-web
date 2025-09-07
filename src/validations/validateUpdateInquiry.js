import validator from 'validator'

const validateUpdateInquiry = (data) => {
  let errors = {}

  const { title, description } = data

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

export default validateUpdateInquiry
