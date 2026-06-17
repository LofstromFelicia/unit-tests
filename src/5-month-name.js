export const monthName = (monthNumber) => {
  if (monthNumber < 1 || monthNumber > 12) {
    return null
  }

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  return months[monthNumber - 1]
}
