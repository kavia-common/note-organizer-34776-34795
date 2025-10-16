import Blits from '@lightningjs/blits'
import Header from './components/Header.js'
import Sidebar from './components/Sidebar.js'
import Editor from './components/Editor.js'

/**
 * Root Application composing Header, Sidebar, and Editor.
 * Uses static literals in template to satisfy Blits precompiler.
 */
export default Blits.Application({
  components: { Header, Sidebar, Editor },
  template: `
    <Element w="1920" h="1080" color="0xfff9fafb">
      <Header></Header>
      <Sidebar ref="sidebar"></Sidebar>
      <Editor ref="editor"></Editor>
    </Element>
  `,
  methods: {
    // PUBLIC_INTERFACE
    focusSidebar() {
      /** Move focus to sidebar component */
      if (this.$refs && this.$refs.sidebar && this.$refs.sidebar.focus) {
        this.$refs.sidebar.focus()
      }
    },
    // PUBLIC_INTERFACE
    focusEditor() {
      /** Move focus to editor component */
      if (this.$refs && this.$refs.editor && this.$refs.editor.focus) {
        this.$refs.editor.focus()
      }
    }
  },
  input: {
    left() {
      this.focusSidebar()
    },
    right() {
      this.focusEditor()
    }
  }
})
