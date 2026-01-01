# mirrormate-clock-plugin

MagicMirror-inspired clock widget for [MirrorMate](https://github.com/orangekame3/mirrormate).

## Installation

```bash
npm install mirrormate-clock-plugin
```

## Configuration

Add to your `config/plugins.yaml`:

```yaml
plugins:
  clock:
    enabled: true
    position: top-left  # top-left, top-right, bottom-left, bottom-right
    config:
      timezone: "Asia/Tokyo"
      format24h: true
      showSeconds: false
      showDate: true
      dateFormat: "long"  # short, long, full
      showWeekday: true
      locale: "ja-JP"
```

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `timezone` | string | `"Asia/Tokyo"` | IANA timezone identifier |
| `format24h` | boolean | `true` | Use 24-hour format |
| `showSeconds` | boolean | `false` | Display seconds |
| `showDate` | boolean | `true` | Display date |
| `dateFormat` | string | `"long"` | Date format: `short`, `long`, `full` |
| `showWeekday` | boolean | `true` | Display weekday |
| `locale` | string | `"ja-JP"` | Locale for formatting |

## License

MIT
