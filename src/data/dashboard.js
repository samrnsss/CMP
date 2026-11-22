export const progressData = [
  { month: 'Jun', planned: 49, actual: 46 },
  { month: 'Jul', planned: 54, actual: 52 },
  { month: 'Aug', planned: 59, actual: 55 },
  { month: 'Sep', planned: 64, actual: 61 },
  { month: 'Oct', planned: 69, actual: 66 },
  { month: 'Nov', planned: 74, actual: 68 },
]

export const formatINR = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 1, notation: 'compact' }).format(amount)
