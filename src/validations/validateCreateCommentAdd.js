import validator from 'validator'

const validateCreateCommentAdd = (data) => {
  let errors = {}

  const { comment } = data

  if (validator.isEmpty(comment)) {
    errors.comment = 'Please Enter Comment'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateCreateCommentAdd
