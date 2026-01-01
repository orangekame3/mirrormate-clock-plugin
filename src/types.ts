export interface ClockPluginConfig {
  timezone?: string;
  format24h?: boolean;
  showSeconds?: boolean;
  showDate?: boolean;
  dateFormat?: "short" | "long" | "full";
  showWeekday?: boolean;
  locale?: string;
}

export interface ClockWidgetProps {
  config?: ClockPluginConfig;
}
