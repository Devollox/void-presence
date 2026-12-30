# Desktop Interface Redesign

## New

- **Unified Drag-and-Drop System** — added a shared pointer-based drag-and-drop implementation for desktop tabs, sidebar groups, workspace items, account links, and presence lists. All systems now use the same drag threshold, live sibling shifting, drop animation, click suppression, and `Escape` / focus-loss cancellation behavior.
- **Consistent Reorder Animations** — unified reorder animations across tabs, sidebar groups, workspace items, account links, and presence lists: dragged elements follow the pointer, neighboring items shift smoothly, and the final position is committed after the drop animation.
- **Tab Reordering & Persistence** — added drag-and-drop tab sorting with `localStorage` state persistence and dynamic `Ctrl+1..9` shortcut assignment.
- **Closable Tabs** — added close buttons and middle-click tab closing, automatic switching to a neighboring tab, and protection against closing the last remaining tab.
- **Tab Restoration** — added persistence for open tabs, their order, and the active tab. Closed tabs reopen when selecting their section in the sidebar or navigating through history.
- **Keyboard-Aware Tooltips** — added a global tooltip system with shortcut badges, real-time key press highlighting, and automatic hotkey triggering.
- **Navigation History** — added a `Back` and `Forward` navigation stack with `Alt+←` / `Alt+→` shortcuts and `[` hotkey support for toggling the sidebar.
- **Interactive Sidebar Resizer** — added a draggable sidebar edge handle with cursor-tracking vertical glow, a floating resize/collapse tooltip, click-to-collapse support, and `localStorage` width persistence.
- **Sidebar Peek** — added an overlay preview of the collapsed sidebar with a theme-aware dimmed backdrop, rounded right corners, and dismissal by clicking the backdrop, selecting a navigation item, or pressing `Escape`.
- **Sidebar Reordering & Collapsible Groups** — added drag-and-drop sorting for sidebar groups, workspace items, and account links, along with smooth accordion transitions and `inert` focus management.
- **Changelog Unread Indicator** — added an unread dot badge on the `Changelog` sidebar item with hover scaling and persistent read state.
- **Live Status Indicator** — added a pulsing connection status dot (`Online`, `Syncing`, `Offline`) synced with real-time Discord RPC states.
- **Expanded Localization** — added full support for Chinese (`zh`), Japanese (`ja`), German (`de`), French (`fr`), Korean (`ko`), Portuguese (`pt`), and Spanish (`es`), expanding the interface from English, Russian, and Turkish to 10 available languages.
- **Synchronized Status Indicators** — unified the main connection dot and the `Logs` indicators in the sidebar and tab bar around real-time Discord RPC states. The main dot pulses while online; the `Logs` dots appear only for syncing (warning) or offline (error) states, with the tab indicator positioned next to the close button.
- **Ticket-Based Deep Links** — added a unified one-time ticket system for configuration imports and plugin installation. Deep links now carry only a short-lived ticket instead of raw payloads or download URLs; the app exchanges it for server-validated action data.
- **Held Ctrl Tab Hints** — added a 1-second delay before `Ctrl+1..9` shortcut hints replace desktop tab icons. Releasing `Ctrl` immediately restores the regular icons.
- **Refined Welcome Styling** — cleaned up the welcome stylesheet and retained support for theme and language selection.
- **Polished Onboarding Controls** — improved theme previews, language pills, and the primary continue action with consistent visual states.
- **System-Aware Theme Selection** — the welcome screen now preselects Light or Dark based on the operating system color scheme.
- **Persistent Theme Preference** — a user-selected theme continues to override the system default after onboarding.
- **Added Silent Update Cleanup** — introduced a background cleanup function that removes obsolete Void Presence update and installer files.
- **Preserved Active Installer** — cleanup retains update artifacts matching the currently running application version.
- **Cross-Platform File Maintenance** — cleanup supports Windows, macOS, and Linux update installer formats without user-facing logs.
- **Added First-Run Desktop Tab Reset** — legacy open desktop tabs are closed during first initialization.
- **Added Reset Flag** — added `desktop-tabs-reset-v1` to ensure the cleanup runs only once.
- **Reused Close Tab Behavior** — non-default tabs are closed through the existing `closeTab()` logic.
- **Reset Saved Tab State** — `desktop-tabs-v1` is updated to contain only Presence and Settings after the first-run reset.
- **Config Migration** — added automatic migration that runs on startup, detects missing fields in existing config files in `userData`, and fills them with default values. Adding a new field to any config object in `config.ts` is enough — no manual migration steps required.
- **URL Whitespace Stripping** — spaces are now automatically removed from button URLs and image URLs at input time and on save, preventing broken links caused by accidental whitespace.
- **Russian Localization** — added full Russian translation across the entire interface: all tabs, sidebar items, tooltips, placeholders, aria-labels, dialogs, toasts, log messages, tray menu, onboarding, settings, plugins, and changelogs page.
- **Tooltip & Aria-Label Translation** — `applyLanguage()` now updates `data-tooltip`, `aria-label`, and `placeholder` attributes from `data-i18n-tooltip`, `data-i18n-aria-label`, and `data-i18n-placeholder` on every language change. Previously only `textContent` was updated.
- **Configs › Presence and Configs › Status Tabs** — added both sub-config pages as static tabs in the tab bar with proper icons, tooltips, and i18n support. Tabs are hidden by default and appear when opened from the sidebar.
- **Tray Menu Localization** — tray context menu labels (`Show Window`, `Restart Presence`, `Stop Presence`, `Check Updates`, `Quit`) now use the current app language via `translations.ts`.
- **Custom Status Start Log** — added an info log entry when the custom status worker starts, showing a masked token (`xxxx****xxxx`) for easier debugging — matching the existing RPC connection log.
- **Activity Type & Timestamp Summary Translation** — the trigger buttons showing current activity type (`Playing`, `Watching`, etc.) and timestamp mode (`Now · Plain`, `Persist`, etc.) now display translated values instead of hardcoded English strings.
- **Dialog Option Hints Translation** — all `.dialog-option-hint` descriptions in the Activity Type and Timestamp dialogs (`Shows "Playing" prefix in Discord`, `Timer starts when Discord connects`, etc.) now use `data-i18n` and are fully translated.

## Improved

- **Drag-and-Drop Consistency** — aligned desktop tab, sidebar, and presence-list drag-and-drop implementations around one interaction model: pointer events, a 4 px activation threshold, animated sibling displacement, a 220 ms drop transition, and protection against accidental clicks after dragging.
- **Theme Tokens & Typography** — unified `:root` and `html.dark` variables, transition timings, and `Inter Variable` font styling across light and dark themes.
- **Workspace Content Surface & Headers** — styled the main view container as a rounded framed surface with unified view headers and pill action buttons.
- **Account Dialog** — updated the account modal with a blurred backdrop, elevated surface styling, profile card layout, and click-outside dismissal.
- **Sidebar Toggle & Log Badges** — added animated panel expansion for the sidebar toggle icon with state persistence and status badges on the `Logs` tab.
- **Sidebar Motion & Layout** — reworked sidebar and main-content transitions to coordinate expansion and collapse while keeping overlay previews independent of the main layout.
- **Tab Drag-and-Drop** — updated dragging to move the entire tab together with its close button, exclude hidden tabs, and synchronize reordered tabs with navigation persistence.
- **Tab Styling & Title Fade** — restored flexible tab sizing, enforced single-line titles with a right-edge gradient fade mask on narrow inactive tabs, and added hover, focus, active, dragging, and dropping states.
- **Drag Interaction Handling** — added click suppression after tab dragging and cancellation handling for `Escape`, pointer cancellation, and window focus loss.
- **Reduced Motion** — extended reduced-motion support to all drag-and-drop surfaces, including tab dragging, sidebar reordering, presence-list reordering, close-button transitions, sidebar resizing, previews, and backdrop animations.
- **External Link Validation** — improved URL validation for external links opened from the main window.
- **Account Localization** — expanded localization for account settings, error messages, and the account login flow.
- **UI Cleanup** — removed the bottom border from the tab bar, removed the sidebar toggle animation and state persistence, and updated app content background styling.
- **i18n Initialization Order** — `initLanguage()` now awaits i18next readiness before calling `applyLanguage()`, and the entire `DOMContentLoaded` handler awaits language initialization. This fixes translated text not appearing on first load for static DOM elements like tab titles.
- **`{count}` Interpolation Fix** — fixed `{count} статусов` not interpolating — corrected to `{{count}}` (i18next double-brace format). Same fix applied to `updateOverlay.newVersionAvailable`.
- **Placeholder Key Aliases** — added missing short-form aliases (`config.configNamePlaceholder`, `config.searchConfigsPlaceholder`, `config.statusProfileNamePlaceholder`, `config.searchStatusesPlaceholder`) matching the keys used in `placeholders.ts`.
- **Tab Title Translation** — `Configs › Presence` and `Configs › Status` tab titles are now translated via `data-i18n-tab-title` attribute, resolved in `views-nav.ts` before inserting the title element.
- **Hardcoded Strings Localized** — translated previously hardcoded English strings in: `details.ts` (No cycles saved, Party size, Current/Max), `changelogs-page.ts` (No releases found, Could not load releases, tag labels), `sidebar-account.ts` (Your account), `import.ts` (Imported profile/status), `toasts.ts` (Undo button label), `index.ts` (protocol error toasts).
- **Plugin Remove Button** — replaced the `×` icon button with a trash icon using `config-activity-btn danger icon` styles from the configs page, matching the visual language of the rest of the app.
- **`marked` Dependency Removed** — replaced the `marked` library in `update.ts` with the existing `parseMarkdown()` function from `changelogs-page.ts`. The function is now exported and shared. Removes ~50 kB from the renderer bundle.
- **`readSettings()` Called Once** — `createMainWindow()` no longer calls `readSettings()` internally; settings are read once in `main.ts` and passed as a parameter, eliminating a redundant disk read on startup.

## Added

- **Settings Page** — added a settings page with General, Language, and Appearance sections.
- **Keyboard Shortcuts Modal** — added a searchable keyboard shortcuts modal with localization support.
- **Help Menu Accessibility** — added keyboard navigation, shortcut support, tooltip data attributes, and improved help menu structure.
- **Account Management** — added account login, logout, profile display, sidebar synchronization, fallback avatars, and enhanced account menu styling.
- **Plugin Installation Flow** — added an installation confirmation dialog, improved toast notifications, configuration import validation, client ID controls, and account profile synchronization.
- **Status Tutorial Card** — added a tutorial card to the Status section.
- **Timestamp Language Support** — added Chinese (`zh`) and Japanese (`ja`) support for timestamp formatting.
- **Desktop Authentication Types** — added desktop authentication types and interfaces.

## Chore

- **Version Bump** — bumped the application version to `4.5.0`.
