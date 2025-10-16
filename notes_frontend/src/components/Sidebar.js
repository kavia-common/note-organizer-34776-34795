import Blits from '@lightningjs/blits'
import theme from '../styles/theme'
import { store } from '../state/store'

const ITEM_H = 72
const VIEW_H = 1080 - 88 // below header

export default Blits.Component('Sidebar', {
  state() {
    const s = store.getState()
    return {
      notes: s.notes,
      activeId: s.activeId,
      scrollY: 0,
      hoverIndex: -1
    }
  },
  created() {
    this.unsub = store.subscribe((s) => {
      this.notes = s.notes
      this.activeId = s.activeId
      this.$patch()
    })
  },
  destroyed() {
    this.unsub && this.unsub()
  },
  template: `
    <Element x="0" y="88" w="560" h="992" color="0xffffffff">
      <!-- right divider -->
      <Element x="559" y="0" w="1" h="992" color="0xffE5E7EB" />

      <Element x="0" y="0" w="560" h="992" :y="-$scrollY">
        <Element 
          :for="(item, index) in $notes" 
          :key="$item.id" 
          x="0" 
          :y="$index * 72"
          w="560" 
          h="72"
          color="0xffffffff"
          :alpha="$item.id === $activeId ? 0.06 : 0"
          radius="0"
          @enter="$select($item.id)"
          @move="$focusIndex($index)"
        >
          <Text 
            x="24" y="16" w="512" h="40" 
            :content="$item.title || 'Untitled'" 
            fontFace="Regular" 
            fontSize="24" 
            :textColor="$item.id === $activeId ? 0xff2563EB : 0xff111827"
          />
          <Text 
            x="24" y="44" w="512" h="24" 
            :content="formatDate($item.updatedAt)" 
            fontFace="Regular" 
            fontSize="18" 
            textColor="0xff6B7280"
            alpha="0.9"
          />
          <!-- bottom divider -->
          <Element x="0" y="71" w="560" h="1" color="0xffE5E7EB" alpha="0.6" />
        </Element>
      </Element>

      <!-- Scrollbar (simple) -->
      <Element 
        x="540" y="8" w="4" h="976" 
        color="0xffE5E7EB" alpha="0.5"
      />
      <Element 
        x="540" 
        :y="calcScrollThumbY()" 
        w="4" 
        :h="calcScrollThumbH()" 
        color="0xff2563EB" alpha="0.8" 
        radius="2"
      />
    </Element>
  `,
  methods: {
    formatDate(ts) {
      if (!ts) return ''
      const d = new Date(ts)
      return d.toLocaleString()
    },
    calcScrollThumbH() {
      const total = this.notes.length * ITEM_H
      if (total <= VIEW_H) return 0
      const ratio = VIEW_H / total
      return Math.max(24, Math.floor(VIEW_H * ratio))
    },
    calcScrollThumbY() {
      const total = this.notes.length * ITEM_H
      if (total <= VIEW_H) return 8
      const maxScroll = Math.max(0, total - VIEW_H)
      const ratio = this.scrollY / maxScroll
      const track = VIEW_H - 16 - this.calcScrollThumbH()
      return 8 + Math.floor(track * ratio)
    },
    // PUBLIC_INTERFACE
    $select(id) {
      /** Select a note by id */
      store.setActive(id)
    },
    // PUBLIC_INTERFACE
    $focusIndex(index) {
      /** Focus item by index (for hover-like feedback) */
      this.hoverIndex = index
      this.$patch()
    },
    scroll(delta) {
      const total = this.notes.length * ITEM_H
      const maxScroll = Math.max(0, total - VIEW_H)
      this.scrollY = Math.max(0, Math.min(maxScroll, this.scrollY + delta))
      this.$patch()
    }
  },
  input: {
    up() {
      this.scroll(-ITEM_H)
    },
    down() {
      this.scroll(ITEM_H)
    },
    left() {
      // noop
    },
    right() {
      // pass focus to editor via parent
      this.parent && this.parent.focus && this.parent.focus()
    },
    enter() {
      // select hovered if any
      if (this.hoverIndex >= 0 && this.hoverIndex < this.notes.length) {
        this.$select(this.notes[this.hoverIndex].id)
      }
    }
  }
})
