// Calendar.types.ts
export interface CalendarProps {
    /** Выбранная дата. null, если дата не выбрана. */
    value: Date | null;

    /** Вызывается при выборе даты пользователем. */
    onValueChange: (date: Date) => void;

    /** Отображаемый месяц в управляемом режиме. */
    month?: Date;

    /** Вызывается при изменении отображаемого месяца. */
    onMonthChange?: (month: Date) => void;

    /** Минимальная доступная для выбора дата. */
    minDate?: Date;

    /** Максимальная доступная для выбора дата. */
    maxDate?: Date;

    /** Определяет недоступность даты для выбора. */
    isDateDisabled?: (date: Date) => boolean;

    /** Автоматически устанавливает фокус при монтировании. */
    autoFocus?: boolean;
}