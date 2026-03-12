/**
 * ClassInsight AI - Desktop Integration Service
 *
 * This module is the TAURI BOUNDARY for all native desktop integrations.
 * All Tauri-specific `invoke()` calls should live here and nowhere else.
 *
 * The UI layer never imports from '@tauri-apps/api' directly.
 * Only this module does, keeping the UI completely decoupled from
 * Tauri's runtime and testable in a plain browser environment.
 *
 * STATUS: STUB - Replace with actual invoke() calls as features are built.
 */

export type DesktopNotification = {
  title: string;
  body: string;
  icon?: string;
};

export type LocalStorageKey =
  | 'user_preferences'
  | 'selected_school'
  | 'last_session'
  | 'notification_settings';

export const desktopService = {
  /**
   * Send a system-level desktop notification.
   * TAURI: invoke('notify', { title, body })
   */
  sendNotification: async (_notification: DesktopNotification): Promise<void> => {
    // STUB: console.log('[Desktop] Notification:', notification);
    // FUTURE: await invoke('notify', notification);
    return Promise.resolve();
  },

  /**
   * Read from native local storage (beyond browser localStorage).
   * TAURI: invoke('read_store', { key })
   */
  readStore: async <T>(key: LocalStorageKey): Promise<T | null> => {
    // STUB: falls back to browser localStorage
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  },

  /**
   * Write to native local storage.
   * TAURI: invoke('write_store', { key, value })
   */
  writeStore: async <T>(key: LocalStorageKey, value: T): Promise<void> => {
    // STUB: uses browser localStorage
    localStorage.setItem(key, JSON.stringify(value));
    return Promise.resolve();
  },

  /**
   * Get app version from Tauri.
   * TAURI: getVersion() from '@tauri-apps/api/app'
   */
  getAppVersion: async (): Promise<string> => {
    // STUB
    return '1.0.0-beta';
  },

  /**
   * Open a file/export dialog for report exports.
   * TAURI: open() from '@tauri-apps/api/dialog'
   */
  openExportDialog: async (_filename: string): Promise<string | null> => {
    // STUB
    // FUTURE: return await save({ defaultPath: filename, filters: [{ name: 'PDF', extensions: ['pdf'] }] });
    return null;
  },

  /**
   * Check if running inside Tauri desktop environment.
   */
  isTauriEnvironment: (): boolean => {
    return typeof window !== 'undefined' && '__TAURI__' in window;
  },
};
