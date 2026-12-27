export const rpDisplay = (inputNumber) =>
    Intl.NumberFormat('ID', {style: 'currency', currency: 'IDR', minimumFractionDigits: 0}).format(inputNumber);
export const intDisplay = (inputNumber) => Intl.NumberFormat('ID').format(inputNumber);
export const extractNumber = (inputText) => Number(inputText.replace(/\D/g, ''));
// Invoice dates are stored as midnight in Jakarta, so format them there for every viewer
const invoiceDateFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
});
export const dateToYyyyMmDd = date => invoiceDateFormat.format(new Date(date));