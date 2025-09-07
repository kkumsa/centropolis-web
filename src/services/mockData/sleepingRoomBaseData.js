/**
 * 남성 수면실 좌석 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 좌석의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const seatSlotsTemplateMale = [
  { id: 1, number: '1', status: true, type: 'free' },
  { id: 2, number: '2', status: true, type: 'free' },
  { id: 3, number: '3', status: true, type: 'free' },
  { id: 4, number: '4', status: true, type: 'free' },
  { id: 5, number: '5', status: true, type: 'free' },
  { id: 6, number: '6', status: true, type: 'free' },
  { id: 7, number: '7', status: true, type: 'free' },
  { id: 8, number: '8', status: true, type: 'free' },
  { id: 9, number: '9', status: true, type: 'free' },
  { id: 10, number: '10', status: true, type: 'free' },
  { id: 11, number: '11', status: true, type: 'free' },
  { id: 12, number: '12', status: true, type: 'free' },
  { id: 13, number: '13', status: true, type: 'free' },
  { id: 14, number: '14', status: true, type: 'free' },
  { id: 15, number: '15', status: true, type: 'free' },
  { id: 16, number: '16', status: true, type: 'free' },
  { id: 17, number: '17', status: true, type: 'paid' },
  { id: 18, number: '18', status: true, type: 'paid' },
  { id: 19, number: '19', status: true, type: 'paid' },
  { id: 20, number: '20', status: true, type: 'paid' }
]

/**
 * 여성 수면실 좌석 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 좌석의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const seatSlotsTemplateFemale = [
  { id: 35, number: '15', status: true, type: 'paid' },
  { id: 36, number: '16', status: true, type: 'paid' },
  { id: 37, number: '17', status: true, type: 'paid' },
  { id: 38, number: '18', status: true, type: 'paid' },
  { id: 21, number: '1', status: true, type: 'free' },
  { id: 22, number: '2', status: true, type: 'free' },
  { id: 23, number: '3', status: true, type: 'free' },
  { id: 24, number: '4', status: true, type: 'free' },
  { id: 25, number: '5', status: true, type: 'free' },
  { id: 26, number: '6', status: true, type: 'free' },
  { id: 27, number: '7', status: true, type: 'free' },
  { id: 28, number: '8', status: true, type: 'free' },
  { id: 29, number: '9', status: true, type: 'free' },
  { id: 30, number: '10', status: true, type: 'free' },
  { id: 31, number: '11', status: true, type: 'free' },
  { id: 32, number: '12', status: true, type: 'free' },
  { id: 33, number: '13', status: true, type: 'free' },
  { id: 34, number: '14', status: true, type: 'free' }
]

/**
 * 골프 좌석 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 좌석의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const seatSlotsTemplateGolf = [
  { id: 1, number: '1', status: true, type: 'golfseat' },
  { id: 2, number: '2', status: true, type: 'golfseat' },
  { id: 3, number: '3', status: true, type: 'golfseat' },
  { id: 4, number: '4', status: true, type: 'golfseat' }
]

/**
 * 남성 수면실 좌석 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 좌석의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const seatSlotsTemplateRefresh = [
  { id: 1, number: '1', status: true, type: 'paid' },
  { id: 2, number: '2', status: true, type: 'paid' },
  { id: 3, number: '3', status: true, type: 'free' },
  { id: 4, number: '4', status: true, type: 'free' },
  { id: 5, number: '5', status: true, type: 'free' },
  { id: 6, number: '6', status: true, type: 'paid' },
  { id: 7, number: '7', status: true, type: 'paid' }
]

/**
 * 30분 단위 시간 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 시간대의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const timeSlotsTemplateHalfHourly = [
  { id: '09:00', time: '9:00', status: true, period: 'am' },
  { id: '09:30', time: '9:30', status: true, period: 'am' },
  { id: '10:00', time: '10:00', status: true, period: 'am' },
  { id: '10:30', time: '10:30', status: true, period: 'am' },
  { id: '11:00', time: '11:00', status: true, period: 'am' },
  { id: '11:30', time: '11:30', status: true, period: 'am' },
  { id: '12:00', time: '12:00', status: true, period: 'pm' },
  { id: '12:30', time: '12:30', status: true, period: 'pm' },
  { id: '13:00', time: '1:00', status: true, period: 'pm' },
  { id: '13:30', time: '1:30', status: true, period: 'pm' },
  { id: '14:00', time: '2:00', status: true, period: 'pm' },
  { id: '14:30', time: '2:30', status: true, period: 'pm' },
  { id: '15:00', time: '3:00', status: true, period: 'pm' },
  { id: '15:30', time: '3:30', status: true, period: 'pm' },
  { id: '16:00', time: '4:00', status: true, period: 'pm' },
  { id: '16:30', time: '4:30', status: true, period: 'pm' },
  { id: '17:00', time: '5:00', status: true, period: 'pm' },
  { id: '17:30', time: '5:30', status: true, period: 'pm' },
  { id: '18:00', time: '6:00', status: false, period: '' } // 종료시간을 표현하기 위해서만 존재
]

/**
 * 1시간 단위 시간 배치를 위한 목(Mock) 데이터.
 * 컴포넌트에 전달되는 시간대의 초기 구조가 결정!!! 상태 정보는 임시. (실제는 API Data 가 결정)
 */
export const timeSlotsTemplateHourly = [
  { id: '09:00', time: '9:00', status: true, period: 'am' },
  { id: '10:00', time: '10:00', status: true, period: 'am' },
  { id: '11:00', time: '11:00', status: true, period: 'am' },
  { id: '12:00', time: '12:00', status: true, period: 'pm' },
  { id: '13:00', time: '1:00', status: true, period: 'pm' },
  { id: '14:00', time: '2:00', status: true, period: 'pm' },
  { id: '15:00', time: '3:00', status: true, period: 'pm' },
  { id: '16:00', time: '4:00', status: true, period: 'pm' },
  { id: '17:00', time: '5:00', status: true, period: 'pm' },
  { id: '18:00', time: '6:00', status: false, period: '' } // 종료시간을 표현하기 위해서만 존재
]

export const timeSlotsTemplateHourlyConference = [
  { id: '09:00', time: '9:00', status: true, period: 'am' },
  { id: '10:00', time: '10:00', status: true, period: 'am' },
  { id: '11:00', time: '11:00', status: true, period: 'am' },
  { id: '12:00', time: '12:00', status: true, period: 'pm' },
  { id: '13:00', time: '1:00', status: true, period: 'pm' },
  { id: '14:00', time: '2:00', status: true, period: 'pm' },
  { id: '15:00', time: '3:00', status: true, period: 'pm' },
  { id: '16:00', time: '4:00', status: true, period: 'pm' },
  { id: '17:00', time: '5:00', status: true, period: 'pm' },
  { id: '18:00', time: '6:00', status: true, period: 'pm' },
  { id: '19:00', time: '7:00', status: true, period: 'pm' },
  { id: '20:00', time: '8:00', status: true, period: 'pm' },
  { id: '21:00', time: '9:00', status: true, period: 'pm' },
  { id: '22:00', time: '10:00', status: true, period: 'pm' },
  { id: '23:00', time: '11:00', status: true, period: 'pm' },
  { id: '00:00', time: '12:00', status: false, period: '' } // 종료시간을 표현하기 위해서만 존재
]

export const timeSlotsTemplateGolf = [
  { id: '07:00', time: '7:00', status: true, period: 'am' },
  { id: '08:00', time: '8:00', status: true, period: 'am' },
  { id: '09:00', time: '9:00', status: true, period: 'am' },
  { id: '10:00', time: '10:00', status: true, period: 'am' },
  { id: '11:00', time: '11:00', status: true, period: 'am' },
  { id: '12:00', time: '12:00', status: false, period: 'pm' },
  { id: '13:00', time: '1:00', status: true, period: 'pm' },
  { id: '14:00', time: '2:00', status: true, period: 'pm' },
  { id: '15:00', time: '3:00', status: true, period: 'pm' },
  { id: '16:00', time: '4:00', status: true, period: 'pm' },
  { id: '17:00', time: '5:00', status: true, period: 'pm' },
  { id: '18:00', time: '6:00', status: true, period: 'pm' },
  { id: '19:00', time: '7:00', status: true, period: 'pm' },
  { id: '20:00', time: '8:00', status: true, period: 'pm' },
  { id: '21:00', time: '9:00', status: true, period: 'pm' },
  { id: '22:00', time: '10:00', status: true, period: 'pm' },
  { id: '23:00', time: '11:00', status: false, period: '' } // 종료시간을 표현하기 위해서만 존재
]
