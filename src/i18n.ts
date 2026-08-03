import i18next from 'i18next';
import middleware from 'i18next-http-middleware';

i18next
    .use(middleware.LanguageDetector)
    .init({
        // Ha olyan nyelvet kérnek, amit nem ismerünk, ez lesz az alapértelmezett:
        fallbackLng: 'en',
        resources: {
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
                    }
                }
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
                    }
                }
            }
        }
    });

export default i18next;