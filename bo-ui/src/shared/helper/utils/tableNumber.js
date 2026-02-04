export const tableNumber = (id, currentPage, limit) => {
  const number = id + 1 + (currentPage * limit) - limit
  return number
}
