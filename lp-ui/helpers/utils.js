import Cookies from 'js-cookie';

export function getUserInfo() {
  try {
    const storage = JSON.parse(localStorage.getItem('login_data'));
    const ats = Cookies.get('ATS');
    const uid = Cookies.get('uid');
    const username = Cookies.get('username');
    const { email } = storage;

    return {
      email,
      ats,
      username,
      uid,
    };
  } catch (error) {
    console.log('Error', error);
    return null;
  }
}

export function arrFindAscending(arr) {
  return arr.slice().sort((a, b) => a[key] - b[key]);
}

export function arrFindMaxValue(arr, key) {
  return arr.reduce((max, item) => (item[key] > max[key] ? item : max), arr[0]);
}

export function toRupiah(number) {
  if (number) {
    return 'Rp' + number.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
  } else {
    return 'Rp0';
  }
}
export function getDarkMode() {
  const isDarkMode = localStorage.getItem('isDarkMode');

  if (isDarkMode == undefined || isDarkMode == null) {
    const getDarkMode =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    localStorage.setItem('isDarkMode', getDarkMode);
    return getDarkMode;
  } else {
    return isDarkMode === 'true';
  }
}

export function getWebviewStatus() {
  const isWebView = localStorage.getItem('isWebView');
  if (isWebView) {
    return isWebView == 'true';
  }
  return false;
}

export function formatToWhatsApp(number) {
  // Remove all non-digit characters
  const cleanedNumber = number.replace(/\D/g, '');

  // If the number starts with "0", replace it with "62"
  if (cleanedNumber.startsWith('0')) {
    return '62' + cleanedNumber.slice(1);
  }

  // If the number already starts with "62", return it as is
  if (cleanedNumber.startsWith('62')) {
    return cleanedNumber;
  }

  // If the format is invalid, return an empty string
  return '';
}

export function requireLogin({ $cookies, $router, $route }, delay = 2000) {
  const ATS = $cookies.get('ATS');
  if (!ATS) {
    setTimeout(() => {
      $router.push({
        path: '/login',
        query: { redirect: $route.fullPath },
      });
    }, delay);
    return false;
  }
  return true;
}
export function formatBold(text) {
  if (!text) return '';

  return text.replace(/\*(.*?)\*/g, '<span class="font-semibold">$1</span>');
}
