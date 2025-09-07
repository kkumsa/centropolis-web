// {
// 	"visited_person_company_id":1, //required
//   "visited_person_user_id":15, //required
//   "visited_person_name":"Priya divii", //required
//   "building":"A" //required
//   "floor":"5F", //required
//   "visitor_name":"Shova", //required
//   "visitor_company_name":"Han", //required
//   "visitor_email":"shov@mailinator.com", //required
//   "visitor_mobile":"96321547829", //required
//   "visit_date":"2023-03-28", //required
//   "visit_time":"17:00:00", //required
//   "visit_purpose":"tour" //required
// }
import validator from 'validator'

const validateVisitorApplication = (data, otherValidation) => {
  let errors = {}

  const contactFormat = /^010-\d{4}-\d{4}$/

  const {
    visited_person_company_id,
    visited_person_name,
    building,
    floor,
    visitor_name,
    visitor_email,
    visitor_mobile,
    visit_date,
    visit_time,
    visit_purpose,
    language
  } = data

  const { isAgree } = otherValidation

  if (validator.isEmpty(isAgree.toString())) {
    errors.isAgree = 'Please agree to collect information' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(visited_person_company_id.toString())) {
    errors.company_id = 'Please select a Company' //'사용자는 비워둘 수 없습니다.'
  }
  // if (validator.isEmpty(visited_person_user_id.toString())) {
  //     errors.visited_person_user_id = 'Please enter' //'사용자는 비워둘 수 없습니다.'
  // }
  if (validator.isEmpty(visited_person_name)) {
    errors.visited_person_name = 'Please enter a visited person Name' //'사용자는 비워둘 수 없습니다.'
  } else if (!validator.isLength(visited_person_name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }
  if (validator.isEmpty(building)) {
    errors.building = 'Please enter a building' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(floor)) {
    errors.floor = 'Please select a floor' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(visitor_name)) {
    errors.name = 'Please enter a Name' //'사용자는 비워둘 수 없습니다.'
  } else if (!validator.isLength(visitor_name, { min: 1, max: 100 })) {
    errors.leaseAreaLength = 'Please enter input value of min. 1 and max. 100 characters.'
  }
  // if (validator.isEmpty(visitor_company_name)) {
  //     errors.visitor_company_name = 'Please enter an company name' //'사용자는 비워둘 수 없습니다.'
  // }
  if (validator.isEmpty(visitor_email)) {
    errors.email = 'Please enter an Email'
  } else if (!validator.isEmail(visitor_email)) {
    errors.emailValid = 'Only Valid Email is allowed'
  }
  if (validator.isEmpty(visitor_mobile)) {
    errors.mobile = 'Please enter a mobile no.' //'사용자는 비워둘 수 없습니다.'
  } else if (!contactFormat.test(visitor_mobile)) {
    errors.mobileValid = 'Only valid mobile no. is allowed' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(visit_date)) {
    errors.dateVisit = 'Please select a visit date' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(visit_time)) {
    errors.visitTime = 'Please select visit time' //'사용자는 비워둘 수 없습니다.'
  }

  if (validator.isEmpty(visit_purpose)) {
    errors.purposeVisit = 'Please select visit purpose' //'사용자는 비워둘 수 없습니다.'
  }
  if (validator.isEmpty(language)) {
    errors.language = 'Please select Qr code Lang' //'사용자는 비워둘 수 없습니다.'
  }

  return {
    isInvalid: Object.keys(errors).length > 0,
    error: errors
  }
}

export default validateVisitorApplication
