export const serverApi = (process.env.REACT_APP_API_URL || '').replace(
  /\/$/,
  ''
);
