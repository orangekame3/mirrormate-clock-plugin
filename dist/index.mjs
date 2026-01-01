// src/ClockWidget.tsx
import { useState, useEffect } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function ClockWidget({ config = {} }) {
  const [time, setTime] = useState(/* @__PURE__ */ new Date());
  const {
    timezone = "Asia/Tokyo",
    format24h = true,
    showSeconds = false,
    showDate = true,
    dateFormat = "long",
    showWeekday = true,
    locale = "ja-JP"
  } = config;
  useEffect(() => {
    setTime(/* @__PURE__ */ new Date());
    const interval = setInterval(
      () => {
        setTime(/* @__PURE__ */ new Date());
      },
      showSeconds ? 1e3 : 1e4
    );
    return () => clearInterval(interval);
  }, [showSeconds]);
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : void 0,
    hour12: !format24h
  });
  const dateOptions = {
    timeZone: timezone,
    day: "numeric"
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
  return /* @__PURE__ */ jsxs("div", { className: "clock-widget font-light text-white/90 select-none", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "text-5xl tracking-tight leading-none",
        style: {
          textShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
          fontFamily: "'Roboto Condensed', 'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 300
        },
        children: timeString
      }
    ),
    showDate && /* @__PURE__ */ jsx(
      "div",
      {
        className: "text-lg text-white/70 mt-1 tracking-wide",
        style: {
          textShadow: "0 0 8px rgba(0, 0, 0, 0.4)",
          fontFamily: "'Roboto Condensed', 'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontWeight: 400
        },
        children: dateString
      }
    )
  ] });
}
export {
  ClockWidget,
  ClockWidget as default
};
//# sourceMappingURL=index.mjs.map