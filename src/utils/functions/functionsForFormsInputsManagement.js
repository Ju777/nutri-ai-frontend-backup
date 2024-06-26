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
