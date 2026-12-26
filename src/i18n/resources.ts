import { Resource } from 'i18next';

export const resources: Resource = {
  en: {
    translation: {
      errors: {
        requiredFields: 'All fields are required!',
        invalidFields: 'One or more fields are invalid!',
        invalidId: 'Invalid identifier format!',
        duplicateUser: 'This username or email is already taken!',
        internalError: 'An internal server error occurred',
        invalidCredentials: 'Invalid email or password!',
        unauthorized: 'Authentication required!',
        invalidToken: 'Invalid or expired token!',
        projectNotFound: 'The specified project does not exist!',
        taskNotFound: 'The specified task does not exist or you do not have permission to modify it!',
        invalidTaskStatus: 'Invalid task status!',
      },
    },
  },
  hu: {
    translation: {
      errors: {
        requiredFields: 'Minden mező kitöltése kötelező!',
        invalidFields: 'Egy vagy több mező érvénytelen!',
        invalidId: 'Érvénytelen azonosító formátum!',
        duplicateUser: 'Ez a felhasználónév vagy email cím már foglalt!',
        internalError: 'Belső szerverhiba történt',
        invalidCredentials: 'Hibás email vagy jelszó!',
        unauthorized: 'Azonosítás szükséges!',
        invalidToken: 'Érvénytelen vagy lejárt token!',
        projectNotFound: 'A megadott projekt nem található!',
        taskNotFound: 'A megadott feladat nem található, vagy nincs jogosultságod módosítani!',
        invalidTaskStatus: 'Érvénytelen feladat státusz!',
      },
    },
  },
};
