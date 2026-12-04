import type {Meta, StoryObj} from '@storybook/react-vite';
import {fn} from 'storybook/test';
import {Button, ThemeContext} from '../index.ts';
import {buttonSizes, buttonVariants} from '../components/ButtonProps.ts';

const meta = {
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    args: {
        children: 'Кнопка',
        variant: 'fill',
        size: 'M',
        disabled: false,
        onClick: fn()
    },
    argTypes: {
        variant: {
            control: 'select',
            options: buttonVariants,
        },
        size: {
            control: 'select',
            options: buttonSizes,
        },
        disabled: {control: 'boolean'},
        children: {control: 'text'},
        onClick: {control: false},
        as: {control: false},
        className: {control: false},
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <div style={{ display: 'flex', gap: 12 }}>
            {buttonVariants.map(variant => (
                <Button key={variant} variant={variant}>
                    {variant}
                </Button>
            ))}
        </div>
    ),
};

export const Sizes: Story = {
    parameters: {
        controls: { disable: true },
    },
    render: () => (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {buttonSizes.map(size => (
                <Button key={size} size={size}>
                    {size}
                </Button>
            ))}
        </div>
    ),
};

export const Disabled: Story = {
    args: {disabled: true}
};

export const AsLink: Story = {
    parameters: {
        controls: {disable: true},
    },
    render: () => <Button as="a" href="https://example.com" variant="outline">Ссылка</Button>,
};

export const CustomTheme: Story = {
    parameters: {
        controls: {disable: true},
    },
    render: () => (
        <ThemeContext tokens={{
            button:
                {
                    borderRadius: '20px',
                    variants: {
                        outline: {
                            background: '#6750B4',
                            color: '#FFFFFF',
                            hoverBackground: '#6750A8',
                            activeBackground: '#6750C8'
                        }
                    }
                }
        }}>
            <Button variant="outline">Подтюненная кнопка</Button>
        </ThemeContext>
    ),
};
