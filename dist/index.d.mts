import * as react_jsx_runtime from 'react/jsx-runtime';

interface ClockPluginConfig {
    timezone?: string;
    format24h?: boolean;
    showSeconds?: boolean;
    showDate?: boolean;
    dateFormat?: "short" | "long" | "full";
    showWeekday?: boolean;
    locale?: string;
}
interface ClockWidgetProps {
    config?: ClockPluginConfig;
}

declare function ClockWidget({ config }: ClockWidgetProps): react_jsx_runtime.JSX.Element;

export { type ClockPluginConfig, ClockWidget, type ClockWidgetProps, ClockWidget as default };
