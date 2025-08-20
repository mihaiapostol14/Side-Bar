/* =========================================
   PYTHONDEV SIDEBAR
========================================= */

class Sidebar {
  constructor(sidebarId, toggleId) {
    this.sidebar = document.getElementById(sidebarId)
    this.toggleButton = document.getElementById(toggleId)

    if (!this.sidebar || !this.toggleButton) {
      return
    }

    this.handleToggle = this.handleToggle.bind(this)

    this.init()
  }

  init() {
    this.toggleButton.addEventListener('click', this.handleToggle)
  }

  handleToggle() {
    const isCollapsed = this.sidebar.classList.toggle('collapsed')

    this.toggleButton.setAttribute('aria-expanded', String(!isCollapsed))

    this.toggleButton.setAttribute('aria-label', isCollapsed ? 'Expand sidebar' : 'Collapse sidebar')

    const icon = this.toggleButton.querySelector('i')

    if (icon) {
      icon.classList.toggle('lucide-panel-left-close', !isCollapsed)

      icon.classList.toggle('lucide-panel-left-open', isCollapsed)
    }
  }

  destroy() {
    this.toggleButton?.removeEventListener('click', this.handleToggle)
  }
}

/* =========================================
   GLOBAL SEARCH SHORTCUT
   Ctrl + K / Cmd + K
========================================= */

class SearchShortcut {
  constructor(inputId) {
    this.searchInput = document.getElementById(inputId)

    if (!this.searchInput) {
      return
    }

    this.handleKeydown = this.handleKeydown.bind(this)

    this.init()
  }

  init() {
    document.addEventListener('keydown', this.handleKeydown)
  }

  isTypingTarget(target) {
    if (!(target instanceof Element)) {
      return false
    }

    return Boolean(
      target.closest(
        [
          'input',
          'textarea',
          'select',
          '[contenteditable=""]',
          '[contenteditable="true"]',
          '[contenteditable="plaintext-only"]',
          '[role="textbox"]',
        ].join(','),
      ),
    )
  }

  handleKeydown(event) {
    const isShortcut =
      (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k'

    if (!isShortcut) {
      return
    }

    // Do not interrupt another editable field.
    if (this.isTypingTarget(event.target) && event.target !== this.searchInput) {
      return
    }

    // Prevent browser default shortcut.
    event.preventDefault()

    // Focus the sidebar search.
    this.searchInput.focus()

    // Select existing search content.
    this.searchInput.select()
  }

  destroy() {
    document.removeEventListener('keydown', this.handleKeydown)
  }
}

/* =========================================
   APPLICATION INITIALIZATION
========================================= */

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = new Sidebar('sidebar', 'toggle-btn')

  const searchShortcut = new SearchShortcut('sidebar-search')

  // Optional access for application-level teardown.
  window.pythonDevSidebar = {
    sidebar,
    searchShortcut,

    destroy() {
      sidebar.destroy()
      searchShortcut.destroy()
    },
  }
})
