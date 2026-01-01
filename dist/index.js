"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  ClockWidget: () => ClockWidget,
  default: () => ClockWidget
});
module.exports = __toCommonJS(index_exports);

// src/ClockWidget.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function ClockWidget({ config = {} }) {
  const [time, setTime] = (0, import_react.useState)(/* @__PURE__ */ new Date());
  const {
    timezone = "Asia/Tokyo",
    format24h = true,
    showSeconds = false,
    showDate = true,
    dateFormat = "long",
    showWeekday = true,
    locale = "ja-JP"
  } = config;
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "clock-widget font-light text-white/90 select-none", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
    showDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ClockWidget
});
//# sourceMappingURL=index.js.map