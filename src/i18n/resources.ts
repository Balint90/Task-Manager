import { Resource } from 'i18next';

export const resources: Resource = {
  en: {
    translation: {
      errors: {
        requiredFields: 'All fields are required!',
        duplicateUser: 'This username or email is already taken!',
        internalError: 'An internal server error occurred',
        invalidCredentials: 'Invalid email or password!',
        unauthorized: 'Authentication required!',
        invalidToken: 'Invalid or expired token!',
        projectNotFound: 'The specified project does not exist!',
      },
    },
  },
  hu: {
    translation: {
      errors: {
        requiredFields: 'Minden mező kitöltése kötelező!',
        duplicateUser: 'Ez a felhasználónév vagy email cím már foglalt!',
        internalError: 'Belső szerverhiba történt',
        invalidCredentials: 'Hibás email vagy jelszó!',
        unauthorized: 'Azonosítás szükséges!',
        invalidToken: 'Érvénytelen vagy lejárt token!',
        projectNotFound: 'A megadott projekt nem található!',
      },
    },
  },
};
