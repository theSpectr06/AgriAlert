import { useTranslation as useI18Next } from 'react-i18next';

export function useTranslation() {
    const { t, i18n } = useI18Next();

    return {
        t,
        currentLanguage: i18n.language,
        changeLanguage: (lang: string) => i18n.changeLanguage(lang),
        isLoading: i18n.isInitialized === false
    };
}
