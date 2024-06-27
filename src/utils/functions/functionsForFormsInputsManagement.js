import sanitizeHtml from "sanitize-html";

// Function that clean inputs forms
export const cleanInput = (dirtyInput) => {
  const cleanCode = sanitizeHtml(dirtyInput, {
    allowedTags: [],
    allowedAttributes: {},
  });

  return cleanCode;
};

// Function that controls if passwords used for resgitration match
export const doPasswordsMatch = (password, confirmed) => {
  return password === confirmed;
};

// Function that validate a secure password format at registration
export const isPasswordSecure = (password) => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*\\|])[A-Za-z\d!@#$%^&*\\|]{12,}$/;
  return passwordRegex.test(password);
};

// Functions related to CAPTCHA
// Generate a 6 random characters string
export const generateCaptcha = () => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let captcha = "";

  for (let i = 0; i < 6; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    captcha += characters[randomIndex];
  }

  return captcha;
};

// Compare an input with a captcha, return true if there is a match.
export const isCaptchaValid = (input, captcha) => {
  return input === captcha ? true : false;
};
