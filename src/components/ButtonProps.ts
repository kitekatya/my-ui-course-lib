import type { ComponentPropsWithRef, ReactNode } from 'react';

export const buttonVariants = ['fill', 'outline', 'text'] as const;
export const buttonSizes = ['S', 'M', 'L'] as const;

export type variant = typeof buttonVariants[number];
export type size = typeof buttonSizes[number];

type BaseProps = {
    /** Содержимое кнопки. */
    children: ReactNode;

    /** Вариант оформления кнопки. */
    variant?: variant;

    /** Размер кнопки. */
    size?: size;

    /** Дополнительный CSS-класс. */
    className?: string;
};

type ButtonElementProps = BaseProps &
    ComponentPropsWithRef<'button'> & {
    /** Отображение компонента в виде обычной кнопки. */
    as?: 'button';

    /** Блокирует взаимодействие с кнопкой. */
    disabled?: boolean;

    /** Обработчик нажатия на кнопку. */
    onClick?: ComponentPropsWithRef<'button'>['onClick'];
};

type AnchorElementProps = BaseProps &
    ComponentPropsWithRef<'a'> & {
    /** Отображение компонента в виде ссылки. */
    as: 'a';

    /** Адрес, по которому осуществляется переход. */
    href?: string;

    /** Обработчик нажатия на ссылку. */
    onClick?: ComponentPropsWithRef<'a'>['onClick'];
};

export type ButtonProps = ButtonElementProps | AnchorElementProps;