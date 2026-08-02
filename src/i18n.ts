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
                        invalidCredentials: 'Invalid email or password!'
                    }
                }
            },
            hu: {
                translation: {
                    errors: {
                        requiredFields: 'Minden mező kitöltése kötelező!',
                        duplicateUser: 'Ez a felhasználónév vagy email cím már foglalt!',
                        internalError: 'Belső szerverhiba történt',
                        invalidCredentials: 'Hibás email vagy jelszó!'
                    }
                }
            }
        }
    });

export default i18next;