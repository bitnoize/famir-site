export default {
  isProduction: process.env.NODE_ENV === 'production',
  currentYear: new Date().getFullYear(),
}
