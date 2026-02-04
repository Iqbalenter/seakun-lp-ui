export function getCustomerInfo() {
  try {
    const customer = JSON.parse(localStorage.getItem('user_data'));
    return customer;
  } catch (error) {
    console.log('Error', error);
    return null;
  }
}
