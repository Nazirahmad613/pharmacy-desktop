
const { contextBridge, ipcRenderer } = require('electron');

console.log('[PRELOAD] Script started');

try {
    contextBridge.exposeInMainWorld('electronAPI', {

        // =========================
        // ایجاد بکاپ
        // =========================
        createBackup: async () => {
            try {
                console.log('[PRELOAD] createBackup called');

                return await ipcRenderer.invoke('create-backup');

            } catch (error) {
                console.error('[PRELOAD] createBackup error:', error);

                return {
                    success: false,
                    message: error.message || 'خطا در ایجاد بکاپ'
                };
            }
        },

        // =========================
        // بازیابی بکاپ
        // =========================
        restoreBackup: async () => {
            try {
                console.log('[PRELOAD] restoreBackup called');

                return await ipcRenderer.invoke('restore-backup');

            } catch (error) {
                console.error('[PRELOAD] restoreBackup error:', error);

                return {
                    success: false,
                    message: error.message || 'خطا در بازیابی بکاپ'
                };
            }
        },

        // =========================
        // ذخیره تنظیمات بکاپ خودکار
        // =========================
        setBackupSchedule: async (scheduleConfig) => {
            try {
                console.log(
                    '[PRELOAD] setBackupSchedule called:',
                    scheduleConfig
                );

                return await ipcRenderer.invoke(
                    'set-backup-schedule',
                    scheduleConfig
                );

            } catch (error) {
                console.error('[PRELOAD] setBackupSchedule error:', error);

                return {
                    success: false,
                    message: error.message || 'خطا در ذخیره تنظیمات'
                };
            }
        },

        // =========================
        // دریافت تنظیمات بکاپ خودکار
        // =========================
        getBackupSchedule: async () => {
            try {
                console.log('[PRELOAD] getBackupSchedule called');

                return await ipcRenderer.invoke(
                    'get-backup-schedule'
                );

            } catch (error) {
                console.error('[PRELOAD] getBackupSchedule error:', error);

                return {
                    success: false,
                    message: error.message || 'خطا در دریافت تنظیمات'
                };
            }
        }

    });

    console.log('[PRELOAD] electronAPI exposed successfully');

} catch (error) {
    console.error('[PRELOAD] Failed to expose electronAPI:', error);
}
