import Blits from '@lightningjs/blits'

// Theme configuration for Ocean Professional style
// Provides colors, spacing, and reusable styles for components
const theme = {
  name: 'Ocean Professional',
  colors: {
    primary: 0xff2563EB,   // Blue-600
    secondary: 0xffF59E0B, // Amber-500
    success: 0xff10B981,   // Teal/green for positive accents
    error: 0xffEF4444,     // Red-500
    background: 0xfff9fafb, // Gray-50 background
    surface: 0xffffffff,   // White surface
    text: 0xff111827,      // Gray-900 text
    textMuted: 0xff6B7280, // Gray-500
    divider: 0xffE5E7EB,   // Gray-200
    shadow: 0x33000000     // subtle shadow alpha
  },
  radius: {
    sm: 6,
    md: 12,
    lg: 20
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32
  },
  // Elevation via subtle overlays (Lightning doesn't have CSS box-shadow)
  elevation: {
    sm: 0x22000000,
    md: 0x33000000
  }
}

// PUBLIC_INTERFACE
function applyTheme(app) {
  /** Apply theme to the Blits app if theme plugin available; otherwise expose via app.config */
  if (app && app.use && Blits.Plugins && Blits.Plugins.Theme) {
    app.use(Blits.Plugins.Theme, { theme })
  } else if (app) {
    app.config = app.config || {}
    app.config.theme = theme
  }
}

export { theme, applyTheme }
export default theme
