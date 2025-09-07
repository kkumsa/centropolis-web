// {
// 	"name":"Aminul"  //required
//   "email":"aminul@divii.com"  //required
//   "lease_area":"prevention"  //optional
//   "title":"It is a long established", //required
//   "contact_no":"72780320459" //required
//   "lease_type":"office/rental" //required
//   "desired_move_in_date":"2023-03-27" //required
//   "business_type":"developing" //required
//   "company_name":"hanriver" //required
//   "user_id":1 //optional , send it when user is logged in
//   "description": "ddd"
// }

import validator from 'validator'

const validateLeaseInquiry = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const { isAgree } = otherValidation
  const {
    name,
    email,
    title,
    contact_no,
    desired_move_in_date,
    business_type,
    lease_area,
    description,
    sectors
  } = data

  if (validator.isEmpty(isAgree.toString())) {
    errors.isAgree = 'Please agree to collect information' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(name)) {
    errors.name = 'Please enter your Name'
  } else if (!validator.isLength(name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }

  if (validator.isEmpty(email)) {
    errors.email = 'Please enter your Email'
  } else if (!validator.isEmail(email)) {
    errors.emailValid = 'Only vaild email id is applicable'
  }
  if (validator.isEmpty(contact_no)) {
    errors.mobile = 'Please enter a contact no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(contact_no)) {
    errors.mobileValid = 'Only valid contact information is applicable' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(business_type)) {
    errors.business_type = 'Please select business type'
  }
  if (validator.isEmpty(desired_move_in_date)) {
    errors.application_date = 'Please Select a Date'
  }
  if (!validator.isLength(lease_area, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }
  if (validator.isEmpty(title)) {
    errors.title = 'Please enter title (between 1 to 50)'
  } else if (!validator.isLength(title, { min: 1, max: 150 })) {
    errors.complaintTitleLength = 'Please enter input value of min. 1 and max. 150 characters.'
  }
  if (validator.isEmpty(sectors)) {
    errors.sectors = 'Please enter sectors'
  }
  if (validator.isEmpty(description)) {
    errors.description = 'Please enter description (between 1 to 500)'
  } else if (!validator.isLength(description, { min: 1, max: 500 })) {
    errors.complaintDescriptionLength = 'Please enter min. 1 and max. 500 characters.'
  }
  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateLeaseInquiry
