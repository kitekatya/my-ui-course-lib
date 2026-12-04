import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../src';

describe('Button', () => {
    it('calls onClick when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Click me</Button>);

        await user.click(screen.getByRole('button', { name: 'Click me' }));

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(<Button disabled onClick={onClick}>Click me</Button>);
        const button = screen.getByRole('button', { name: 'Click me' });
        expect(button).toBeDisabled();

        await user.click(button);

        expect(onClick).not.toHaveBeenCalled();
    });
});
