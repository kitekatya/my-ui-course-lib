import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { ThemeContext } from '../src';
import { LocaleContext, ruRU, enUS, arEG } from '../src/utils/locale.ts';
import '../src/index.css';

const locales = {
    'ru-RU': ruRU,
    'en-US': enUS,
    'ar-EG': arEG,
};

export default definePreview({
    addons: [addonA11y(), addonDocs()],

    globalTypes: {
        theme: {
            description: 'Тема',
            toolbar: {
                title: 'Theme',
                icon: 'paintbrush',
                items: ['light', 'dark'],
            },
        },
        locale: {
            description: 'Локаль',
            toolbar: {
                title: 'Locale',
                icon: 'globe',
                items: Object.keys(locales),
            },
        },
    },

    initialGlobals: {
        theme: 'light',
        locale: 'ru-RU',
    },

    decorators: [
        (Story, context) => {
            const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
            const locale = locales[context.globals.locale as keyof typeof locales] ?? ruRU;

            return (
                <ThemeContext theme={theme}>
                    <LocaleContext.Provider value={locale}>
                        <div
                            style={{
                                padding: 16,
                                background: theme === 'dark' ? '#18181B' : '#FFFFFF',
                                color: theme === 'dark' ? '#F8F8FA' : '#18181B',
                                fontFamily: 'system-ui, sans-serif',
                            }}
                        >
                            <Story />
                        </div>
                    </LocaleContext.Provider>
                </ThemeContext>
            );
        },
    ],

    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
});