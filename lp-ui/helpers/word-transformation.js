export function capitalizeFirstLetter(str) {
  let splitStr = str.toLowerCase().split(' ');

  for (let i = 0; i < splitStr.length; i++) {
    splitStr[i] =
      splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
  }
  return splitStr.join(' ');
}
export function getItemWording(item) {
  const count = item;
  return count === 1 ? `${item} item` : `${item} items`;
}
export function currencyFormat(num) {
  if (num) {
    return `Rp${num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;
  } else if (num == 0) {
    return `Rp${num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;
  }
}

export function fullDate() {
  let today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  return (today = dd + '/' + mm + '/' + yyyy);
}

export function maskName(name) {
  if (name.length === 2) {
    return name[0] + '*';
  } else if (name.length <= 2) {
    return name;
  } else {
    const masked = name[0] + '*'.repeat(name.length - 2) + name.slice(-1);
    return masked;
  }
}

export function formatPhoneNumber(input) {
  if (input.startsWith('0')) {
    return '62' + input.slice(1);
  }
  return input;
}

export function toUnixTimestamp(isoDate) {
  const dateObject = new Date(isoDate);
  return Math.floor(dateObject.getTime() / 1000);
}

export function unixToIsoDate(unix) {
  const dateObject = new Date(unix * 1000); // Convert seconds to milliseconds

  const year = dateObject.getFullYear();
  const month = String(dateObject.getMonth() + 1).padStart(2, '0'); // Month is zero-indexed
  const day = String(dateObject.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function unixToIndonesianDate(unixTimestamp) {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  const dateObject = new Date(unixTimestamp * 1000); // Convert seconds to milliseconds

  const day = dateObject.getDate();
  const month = months[dateObject.getMonth()];
  const year = dateObject.getFullYear();

  return `${day} ${month} ${year}`;
}

export function unixToIndonesianShortDate(unix) {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Ags',
    'Sep',
    'Okt',
    'Nov',
    'Des',
  ];

  const dateObject = new Date(unix * 1000); // Convert seconds to milliseconds

  const day = dateObject.getDate();
  const month = months[dateObject.getMonth()];
  const year = dateObject.getFullYear();

  return `${day} ${month} ${year}`;
}

export function toKebabCase(input) {
  if (input) {
    let kebabCaseString = input
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/\s+/g, '-')
      .toLowerCase();

    return kebabCaseString;
  }
}
const ORDER_STATUS = {
  REGISTERED: 1,
  WAITING_FOR_CONFIRMATION: 2,
  ACTIVE: 3,
  PENDING: 4,
  CANCEL: 5,
  REFUND: 6,
  WAITING_FOR_FOLLOWUP: 7,
  ALL: [1, 2, 3, 4, 5, 6, 7],
};
export function getOrderStatusLabel(orderStatus) {
  switch (orderStatus) {
    case ORDER_STATUS.REGISTERED:
      return 'Registered';
    case ORDER_STATUS.WAITING_FOR_CONFIRMATION:
      return 'Waiting For Confirmation';
    case ORDER_STATUS.ACTIVE:
      return 'Active';
    case ORDER_STATUS.PENDING:
      return 'Pending';
    case ORDER_STATUS.CANCEL:
      return 'Cancel';
    case ORDER_STATUS.WAITING_FOR_FOLLOWUP:
      return 'Waiting For Follow-up';
    default:
      return '';
  }
}
export function formatIndonesianNumber(number) {
  if (!number) return '';

  let cleaned = number.toString().replace(/\D/g, '');

  if (!cleaned || /^0+$/.test(cleaned)) {
    return '';
  }

  if (cleaned.startsWith('62')) {
    return cleaned;
  }

  if (cleaned.startsWith('0')) {
    return '62' + cleaned.slice(1);
  }

  return '62' + cleaned;
}
