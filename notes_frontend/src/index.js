import Blits from '@lightningjs/blits'
import App from './App.js'

// Launch the LightningJS Blits application with explicit size and key mappings.
Blits.Launch(App, 'app', {
  w: 1920,
  h: 1080,
  keys: {
    up: ['ArrowUp', 38],
    down: ['ArrowDown', 40],
    left: ['ArrowLeft', 37],
    right: ['ArrowRight', 39],
    enter: ['Enter', 13],
    back: ['Escape', 27]
  }
})
