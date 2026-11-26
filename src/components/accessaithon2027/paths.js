export const archivePath = import.meta.env.BASE_URL.replace(/\/?$/, '/') + '2026';
export const assetsPath = archivePath + '/assets/';

export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/') + '2027';
export const links = [
  ['Home', home],
  ['Call for Projects', home + '/call-for-projects'],
  ['Schedule', home + '/schedule'],
  ['Registration', home + '/registration'],
  ['Organisation', home + '/organisation'],
  ['Contact', home + '/contact'],
];
