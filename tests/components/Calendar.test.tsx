import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Calendar } from '../../src/components/Calendar';
import { ThemeContext } from '../../src';
import { LocaleContext, enUS } from '../../src/utils/locale';

describe('Calendar', () => {
    it('selects December 15 after navigating from November', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();
        render(
            <ThemeContext theme="light">
                <LocaleContext.Provider value={enUS}>
                    <Calendar value={new Date(2026, 10, 1)} onValueChange={onValueChange} />
                </LocaleContext.Provider>
            </ThemeContext>,
        );
        expect(screen.getByRole('grid', { name: 'November 2026' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Next month' }));
        const december = screen.getByRole('grid', { name: 'December 2026' });
        await user.click(within(december).getByRole('button', { name: 'Dec 15, 2026' }));

        expect(onValueChange).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 15));
    });
});
