export const getUserFromToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub; // email
  } catch (e) {
    return null;
  }
};