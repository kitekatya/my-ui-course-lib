import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import type { CalendarProps } from '../components/Calendar.types';
import { useLocale } from '../utils/locale';
import {Calendar} from "../components/Calendar.tsx";

function CalendarExample(props: CalendarProps) {
    const [date, setDate] = useState(props.value);
    const locale = useLocale();

    const handleValueChange = (next: Date) => {
        setDate(next);
        props.onValueChange(next);
    };

    const formattedDate = date
        ? new Intl.DateTimeFormat(locale.locale).format(date)
        : '—';

    return (
        <div>
            <Calendar
                {...props}
                value={date}
                onValueChange={handleValueChange}
            />
            <p>Выбранная дата: {formattedDate}</p>
        </div>
    );
}

const meta = {
    title: 'Components/Calendar',
    component: Calendar,
    tags: ['autodocs'],
    args: {
        value: new Date(2026, 10, 1),
        onValueChange: fn(),
        onMonthChange: fn(),
    },
    argTypes: {
        value: { control: false },
        onValueChange: { control: false },
        month: { control: false },
        onMonthChange: { control: false },
        minDate: { control: false },
        maxDate: { control: false },
        isDateDisabled: { control: false },
        autoFocus: { control: false },
    },
    parameters: {
        controls: { disable: true },
    },
    render: args => <CalendarExample {...args} />,
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    parameters: {
        docs: {
            source: {
                language: 'tsx',
                type: 'code',
                code: `import { useState } from 'react';
import { Calendar, ThemeContext } from './index';
import { LocaleContext, ruRU } from './utils/locale';

export default function App() {
    const [date, setDate] = useState<Date | null>(null);

    return (
        <ThemeContext theme="light">
            <LocaleContext.Provider value={ruRU}>
                <Calendar value={date} onValueChange={setDate} />
                <p>Выбранная дата: {date?.toLocaleDateString('ru-RU') ?? '—'}</p>
            </LocaleContext.Provider>
        </ThemeContext>
    );
}`,
            },
        },
    },
};

export const WithDateLimits: Story = {
    args: {
        minDate: new Date(2026, 10, 5),
        maxDate: new Date(2026, 10, 25),
        value: new Date(2026, 10, 15),
    },
};

export const WithDisabledWeekends: Story = {
    args: {
        isDateDisabled: date => date.getDay() === 0 || date.getDay() === 6,
    },
};