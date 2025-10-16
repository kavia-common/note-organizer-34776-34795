import Blits from '@lightningjs/blits'
import theme from '../styles/theme'
import { store } from '../state/store'

export default Blits.Component('Header', {
  state() {
    return {
      hoverAdd: false
    }
  },
  template: `
    <Element w="1920" h="88" color="0xffffffff" zIndex="10">
      <!-- subtle bottom divider -->
      <Element x="0" y="87" w="1920" h="1" color="0xffE5E7EB" alpha="0.8" />

      <!-- App Title -->
      <Text x="32" y="24" :content="'Note Organizer'" fontFace="Regular" fontSize="36" textColor="0xff111827" />

      <!-- Add Button -->
      <Element 
        x="1720" y="16" w="168" h="56" 
        color="0xff111827"
        alpha="0.08" 
        radius="12"
        @enter="$onAdd"
        @focus="$onFocusAdd"
        @unfocus="$onUnfocusAdd"
      >
        <Element x="1" y="1" w="168" h="56" color="0xffffffff" radius="12" />
        <Text x="24" y="16" :content="'Add Note'" fontFace="Regular" fontSize="24" textColor="0xff2563EB" />
      </Element>
    </Element>
  `,
  methods: {
    // PUBLIC_INTERFACE
    $onAdd() {
      /** Handler to create a new note via store */
      store.createNote()
    },
    $onFocusAdd() {
      this.hoverAdd = true
    },
    $onUnfocusAdd() {
      this.hoverAdd = false
    }
  },
  input: {
    enter() {
      // fallback when header has focus
      store.createNote()
    }
  }
})
