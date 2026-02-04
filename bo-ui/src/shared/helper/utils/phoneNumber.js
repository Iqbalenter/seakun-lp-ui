export const phoneNumberDisplay = (phoneNumber) => {
  if (phoneNumber) {
    return '+(62)' + phoneNumber.slice(2)
  } else {
    return '-'
  }
}
