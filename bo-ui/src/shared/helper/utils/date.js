import moment from 'moment'

export const toddmmyyyy = (unix, separator = '-') => {
  // Create a new Date object using the Unix timestamp in milliseconds
  const date = new Date(unix * 1000)

  // Get the day, month, and year components
  const day = date.getDate()
  const month = date.getMonth() + 1 // Months are zero-based
  const year = date.getFullYear()

  // Format the components with leading zeros if needed
  const formattedDay = day < 10 ? '0' + day : day
  const formattedMonth = month < 10 ? '0' + month : month

  // Create the "dd-mm-yyyy" formatted string
  const dateString = `${formattedDay}${separator}${formattedMonth}${separator}${year}`

  return dateString
}

export const toFullStringDate = (unix) => {
  const monthsInIndonesian = [
    'Januari', 'Februari', 'Maret',
    'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September',
    'Oktober', 'November', 'Desember'
  ]

  // Create a new Date object using the Unix timestamp in milliseconds
  const date = new Date(unix * 1000)

  // Get the day, month, and year components
  const day = date.getDate()
  const monthIndex = date.getMonth()
  const year = date.getFullYear()

  // Format the components with leading zeros if needed
  const formattedDay = day < 10 ? '0' + day : day

  // Get the month name in Indonesian
  const monthName = monthsInIndonesian[monthIndex]

  // Create the "DD MonthName YYYY" formatted string
  const indonesianFullDate = `${formattedDay} ${monthName} ${year}`

  return indonesianFullDate
}

export function formatUnixToDate (unixTimestamp) {
  const date = new Date(unixTimestamp * 1000)

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  })
}

export function safeFormatDate (value) {
  if (!value) { return '' }

  if (typeof value === 'number') {
    return moment.unix(value).format('YYYY-MM-DD')
  }

  if (typeof value === 'string') {
    const parsed = moment(value, ['YYYY-MM-DD', moment.ISO_8601], true)
    if (parsed.isValid()) {
      return parsed.format('YYYY-MM-DD')
    }
  }

  return value
}
export function normalizeDate (value, options = {}) {
  if (!value) { return '' }

  const {
    withTime = true,
    withDay = false,
    shortMonth = true
  } = options

  let format = 'DD MMMM YYYY'
  if (shortMonth) { format = 'DD MMM YYYY' }

  if (withTime) { format += ' HH:mm' }
  if (withDay) { format = `ddd, ${format}` }

  const parsed =
    typeof value === 'number'
      ? moment.unix(value)
      : moment(value, [
        'YYYY-MM-DD',
        'YYYY-MM-DD HH:mm',
        'DD-MM-YYYY',
        'DD-MM-YYYY HH:mm',
        moment.ISO_8601
      ], true)

  if (!parsed.isValid()) { return value }

  return parsed.locale('en').utcOffset(7).format(format)
}

export function toUnixWIB (dateString) {
  return moment(dateString, 'YYYY-MM-DD HH:mm')
    .utcOffset(420)
    .unix()
}
