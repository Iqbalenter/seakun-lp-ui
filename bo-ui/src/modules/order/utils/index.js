
import moment from 'moment'
import { REMINDER_STATUS } from 'order/constant/referential.js'
moment.locale('id')

const getReminderStatusFromDate = (expiredDate) => {
  const expiredDateFormat = moment.unix(expiredDate)
  const date = moment()
  const differentDate = expiredDateFormat.diff(date, 'days')
  if (differentDate <= 7 && differentDate >= 1) {
    return REMINDER_STATUS.REMINDER_ONE
  }

  if (differentDate === 0) {
    return REMINDER_STATUS.REMINDER_TWO
  }

  if (differentDate < 0) {
    return REMINDER_STATUS.EXPIRED
  }
}

export {
  getReminderStatusFromDate

}
