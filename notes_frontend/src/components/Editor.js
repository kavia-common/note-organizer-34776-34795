import Blits from '@lightningjs/blits'
import { store } from '../state/store'

export default Blits.Component('Editor', {
  state() {
    const active = store.getActiveNote()
    return {
      activeId: active?.id || null,
      title: active?.title || '',
      content: active?.content || '',
      confirmDelete: false
    }
  },
  created() {
    this.unsub = store.subscribe(() => {
      const active = store.getActiveNote()
      this.activeId = active?.id || null
      this.title = active?.title || ''
      this.content = active?.content || ''
      this.$patch()
    })
  },
  destroyed() {
    this.unsub && this.unsub()
  },
  template: `
    <Element x="560" y="88" w="1360" h="992" color="0xfff9fafb">
      <!-- Work surface card -->
      <Element x="24" y="24" w="1312" h="920" color="0xffffffff" radius="16">
        <!-- Title -->
        <Text x="32" y="28" :content="'Title'" fontSize="20" textColor="0xff6B7280" alpha="0.9" />
        <Element x="32" y="56" w="1248" h="56" color="0xfff9fafb" radius="12">
          <Text x="16" y="14" :content="$title || 'Untitled'" fontSize="28" textColor="0xff111827" />
        </Element>

        <!-- Content -->
        <Text x="32" y="128" :content="'Content'" fontSize="20" textColor="0xff6B7280" alpha="0.9" />
        <Element x="32" y="156" w="1248" h="680" color="0xfff9fafb" radius="12">
          <Text x="16" y="16" w="1200" :content="$content || 'Start typing...'" fontSize="24" textColor="0xff111827" />
        </Element>

        <!-- Actions -->
        <Element x="32" y="860" w="1248" h="48" color="0x00000000">
          <Element x="0" y="0" w="120" h="44" color="0xff2563EB" alpha="0.08" radius="10" @enter="$save">
            <Element x="1" y="1" w="120" h="44" color="0xffffffff" radius="10" />
            <Text x="16" y="8" :content="'Save'" fontSize="22" textColor="0xff2563EB" />
          </Element>

          <Element x="140" y="0" w="140" h="44" color="0xffEF4444" alpha="0.08" radius="10" @enter="$askDelete">
            <Element x="1" y="1" w="140" h="44" color="0xffffffff" radius="10" />
            <Text x="16" y="8" :content="'Delete'" fontSize="22" textColor="0xffEF4444" />
          </Element>
        </Element>
      </Element>

      <!-- Delete confirmation modal -->
      <Element 
        :alpha="$confirmDelete ? 1 : 0" 
        x="0" y="0" w="1360" h="992" 
        color="0x33000000"
      >
        <Element x="360" y="240" w="640" h="320" color="0xffffffff" radius="16">
          <Text x="32" y="32" :content="'Delete note?'" fontSize="32" textColor="0xff111827" />
          <Text x="32" y="88" w="576" :content="'This action cannot be undone.'" fontSize="22" textColor="0xff6B7280" />
          <Element x="32" y="200" w="576" h="56" color="0x00000000">
            <Element x="0" y="0" w="140" h="48" color="0xffEF4444" alpha="0.12" radius="10" @enter="$confirmDeleteYes">
              <Element x="1" y="1" w="140" h="48" color="0xffffffff" radius="10" />
              <Text x="20" y="10" :content="'Delete'" fontSize="24" textColor="0xffEF4444" />
            </Element>
            <Element x="160" y="0" w="140" h="48" color="0xff2563EB" alpha="0.08" radius="10" @enter="$confirmDeleteNo">
              <Element x="1" y="1" w="140" h="48" color="0xffffffff" radius="10" />
              <Text x="20" y="10" :content="'Cancel'" fontSize="24" textColor="0xff2563EB" />
            </Element>
          </Element>
        </Element>
      </Element>
    </Element>
  `,
  methods: {
    // PUBLIC_INTERFACE
    $save() {
      /** Persist current editor values to the active note */
      if (!this.activeId) return
      store.updateNote(this.activeId, { title: this.title, content: this.content })
    },
    // PUBLIC_INTERFACE
    $askDelete() {
      /** Show delete confirmation */
      if (!this.activeId) return
      this.confirmDelete = true
    },
    // PUBLIC_INTERFACE
    $confirmDeleteYes() {
      if (!this.activeId) return
      store.deleteNote(this.activeId)
      this.confirmDelete = false
    },
    // PUBLIC_INTERFACE
    $confirmDeleteNo() {
      this.confirmDelete = false
    }
  },
  input: {
    left() {
      // Move focus to sidebar
      this.parent && this.parent.sidebar && this.parent.sidebar.focus && this.parent.sidebar.focus()
    },
    right() {
      // keep focus
    },
    enter() {
      // As a convenience, save on enter when not in modal
      if (!this.confirmDelete) this.$save()
    }
  }
})
