"use client";

import { useState, useEffect } from "react";
import { ClockWidgetProps } from "./types";

export function ClockWidget({ config = {} }: ClockWidgetProps) {
  const [time, setTime] = useState<Date>(new Date());

  const {
    timezone = "Asia/Tokyo",
    format24h = true,
    showSeconds = false,
    showDate = true,
    dateFormat = "long",
    showWeekday = true,
    locale = "ja-JP",
  } = config;

  useEffect(() => {
    // Update immediately
    setTime(new Date());

    // Then update at interval
    const interval = setInterval(
      () => {
        setTime(new Date());
      },
      showSeconds ? 1000 : 10000
    );

    return () => clearInterval(interval);
  }, [showSeconds]);

  // Format time
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12: !format24h,
  });

  // Format date
  const dateOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    day: "numeric",
  };

  if (showWeekday) {
    dateOptions.weekday = "long";
  }

  if (dateFormat === "short") {
    dateOptions.month = "numeric";
  } else if (dateFormat === "long") {
    dateOptions.month = "long";
  } else if (dateFormat === "full") {
    dateOptions.month = "long";
    dateOptions.year = "numeric";
  }

  const dateFormatter = new Intl.DateTimeFormat(locale, dateOptions);

  const timeString = timeFormatter.format(time);
  const dateString = showDate ? dateFormatter.format(time) : "";

  return (
    <div className="clock-widget font-light text-white/90 select-none">
      <div
        className="text-5xl tracking-tight leading-none"
        style={{
          textShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
          fontFamily:
            "'Roboto Condensed', 'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 300,
        }}
      >
        {timeString}
      </div>
      {showDate && (
        <div
          className="text-lg text-white/70 mt-1 tracking-wide"
          style={{
            textShadow: "0 0 8px rgba(0, 0, 0, 0.4)",
            fontFamily:
              "'Roboto Condensed', 'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontWeight: 400,
          }}
        >
          {dateString}
        </div>
      )}
    </div>
  );
}

export default ClockWidget;
