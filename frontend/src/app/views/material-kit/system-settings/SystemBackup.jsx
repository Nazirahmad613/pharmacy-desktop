
import React, { useState, useEffect } from 'react';

import {
    Box,
    Card,
    CardContent,
    Typography,
    Switch,
    FormControlLabel,
    Button,
    Divider,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Alert,
    Snackbar,
    Grid,
    FormHelperText
} from '@mui/material';

import {
    Backup as BackupIcon,
    Restore as RestoreIcon,
    Save as SaveIcon,
    Schedule as ScheduleIcon
} from '@mui/icons-material';

const SystemBackup = () => {

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    const [autoBackupSettings, setAutoBackupSettings] = useState({
        enabled: false,
        dayOfWeek: 0,
        hour: 2,
        minute: 0
    });

    // وضعیت ارتباط با Electron
    const [electronReady, setElectronReady] = useState(false);

    // نمایش پیام
    const showMessage = (message, severity = 'success') => {
        setSnackbar({
            open: true,
            message,
            severity
        });
    };

    // بستن پیام
    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({
            ...prev,
            open: false
        }));
    };

    // بررسی دسترسی Electron API
    const getElectronAPI = () => {
        if (typeof window === 'undefined') {
            console.error('[BACKUP] Window is unavailable');
            return null;
        }

        const api = window.electronAPI;

        if (!api) {
            console.error(
                '[BACKUP] window.electronAPI is undefined. Check preload path and BrowserWindow settings.'
            );
            return null;
        }

        return api;
    };

    // بررسی اتصال Electron هنگام بازشدن صفحه
    useEffect(() => {
        const checkElectronConnection = () => {
            const api = getElectronAPI();

            if (api) {
                console.log('[BACKUP] Electron API detected:', Object.keys(api));
                setElectronReady(true);
            } else {
                setElectronReady(false);
            }
        };

        checkElectronConnection();
    }, []);

    // ============================
    // ایجاد بکاپ دستی
    // ============================
    const handleBackup = async () => {
        try {
            console.log('[BACKUP] Backup button clicked');

            const electronAPI = getElectronAPI();

            if (!electronAPI) {
                showMessage(
                    'ارتباط با Electron برقرار نیست. فایل Preload و تنظیمات BrowserWindow را بررسی کنید.',
                    'error'
                );
                return;
            }

            if (typeof electronAPI.createBackup !== 'function') {
                showMessage(
                    'تابع createBackup در فایل Preload تعریف نشده است.',
                    'error'
                );
                return;
            }

            const result = await electronAPI.createBackup();

            console.log('[BACKUP] Backup result:', result);

            if (result?.success) {
                showMessage(
                    result.message || 'بکاپ با موفقیت ایجاد شد.',
                    'success'
                );
            } else {
                showMessage(
                    result?.message || 'خطا در ایجاد بکاپ',
                    'error'
                );
            }

        } catch (error) {
            console.error('[BACKUP] Backup error:', error);

            showMessage(
                error?.message || 'خطا در ارتباط با سیستم بکاپ',
                'error'
            );
        }
    };

    // ============================
    // بازیابی بکاپ
    // ============================
    const handleRestoreBackup = async () => {
        try {
            const confirmed = window.confirm(
                '⚠️ هشدار مهم!\n\n' +
                'بازیابی بکاپ، تمام اطلاعات فعلی سیستم را با اطلاعات موجود در فایل بکاپ جایگزین خواهد کرد.\n' +
                'پیشنهاد می‌کنیم ابتدا یک بکاپ جدید از وضعیت فعلی بگیرید.\n\n' +
                'آیا از انجام این کار مطمئن هستید؟'
            );

            if (!confirmed) {
                return;
            }

            const electronAPI = getElectronAPI();

            if (!electronAPI) {
                showMessage(
                    'ارتباط با Electron برقرار نیست. فایل Preload و تنظیمات BrowserWindow را بررسی کنید.',
                    'error'
                );
                return;
            }

            if (typeof electronAPI.restoreBackup !== 'function') {
                showMessage(
                    'تابع restoreBackup در فایل Preload تعریف نشده است.',
                    'error'
                );
                return;
            }

            const result = await electronAPI.restoreBackup();

            console.log('[BACKUP] Restore result:', result);

            if (result?.success) {
                showMessage(
                    result.message || 'بازیابی با موفقیت انجام شد.',
                    'success'
                );

                // درخواست بارگذاری مجدد صفحه پس از بازیابی
                setTimeout(() => {
                    const restart = window.confirm(
                        'برای اعمال تغییرات، صفحه برنامه باید دوباره بارگذاری شود. آیا ادامه می‌دهید؟'
                    );

                    if (restart) {
                        window.location.reload();
                    }
                }, 2000);

            } else {
                showMessage(
                    result?.message || 'خطا در بازیابی بکاپ',
                    'error'
                );
            }

        } catch (error) {
            console.error('[BACKUP] Restore error:', error);

            showMessage(
                error?.message || 'خطا در ارتباط با سیستم بازیابی',
                'error'
            );
        }
    };

    // ============================
    // بارگذاری تنظیمات بکاپ خودکار
    // ============================
    useEffect(() => {

        const loadAutoBackupSettings = async () => {
            try {
                const electronAPI = getElectronAPI();

                if (!electronAPI) {
                    console.warn(
                        '[BACKUP] Electron API is unavailable. Auto backup settings cannot be loaded.'
                    );
                    return;
                }

                if (typeof electronAPI.getBackupSchedule !== 'function') {
                    console.warn(
                        '[BACKUP] getBackupSchedule is not available in Preload.'
                    );
                    return;
                }

                const result = await electronAPI.getBackupSchedule();

                console.log('[BACKUP] Schedule result:', result);

                if (result?.success && result.schedule) {
                    setAutoBackupSettings({
                        enabled: result.schedule.enabled ?? false,
                        dayOfWeek: result.schedule.dayOfWeek ?? 0,
                        hour: result.schedule.hour ?? 2,
                        minute: result.schedule.minute ?? 0
                    });
                }

            } catch (error) {
                console.error(
                    '[BACKUP] Error loading auto backup settings:',
                    error
                );
            }
        };

        loadAutoBackupSettings();

    }, []);

    // ============================
    // ذخیره تنظیمات بکاپ خودکار
    // ============================
    const handleSaveAutoBackup = async () => {
        try {
            const electronAPI = getElectronAPI();

            if (!electronAPI) {
                showMessage(
                    'ارتباط با Electron برقرار نیست. فایل Preload را بررسی کنید.',
                    'error'
                );
                return;
            }

            if (typeof electronAPI.setBackupSchedule !== 'function') {
                showMessage(
                    'تابع setBackupSchedule در Preload تعریف نشده است.',
                    'error'
                );
                return;
            }

            const result = await electronAPI.setBackupSchedule(
                autoBackupSettings
            );

            console.log('[BACKUP] Save schedule result:', result);

            if (result?.success) {
                showMessage(
                    result.message || 'تنظیمات بکاپ خودکار ذخیره شد.',
                    'success'
                );
            } else {
                showMessage(
                    result?.message || 'خطا در ذخیره تنظیمات',
                    'error'
                );
            }

        } catch (error) {
            console.error(
                '[BACKUP] Error saving auto backup settings:',
                error
            );

            showMessage(
                error?.message || 'خطا در ذخیره تنظیمات بکاپ خودکار',
                'error'
            );
        }
    };

    // ============================
    // رابط کاربری
    // ============================
    return (
        <Box sx={{ p: 3 }}>

            <Typography
                variant="h4"
                gutterBottom
                fontWeight="bold"
            >
                پشتیبان‌گیری و بازیابی
            </Typography>

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
            >
                مدیریت نسخه‌های پشتیبان دیتابیس و تنظیمات بکاپ خودکار سیستم
            </Typography>

            {/* وضعیت اتصال Electron */}
            <Alert
                severity={electronReady ? 'success' : 'warning'}
                sx={{ mb: 3 }}
            >
                {electronReady
                    ? 'ارتباط با Electron برقرار است.'
                    : 'ارتباط با Electron برقرار نیست. تنظیمات Preload و BrowserWindow باید بررسی شود.'
                }
            </Alert>

            <Grid container spacing={3}>

                {/* بکاپ دستی و بازیابی */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>

                            <Box
                                display="flex"
                                alignItems="center"
                                gap={1}
                                mb={2}
                            >
                                <BackupIcon color="primary" />

                                <Typography variant="h6">
                                    پشتیبان‌گیری و بازیابی اطلاعات
                                </Typography>
                            </Box>

                            <Divider sx={{ mb: 3 }} />

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                از دیتابیس سیستم نسخه پشتیبان تهیه کنید
                                یا اطلاعات را از روی فایل بکاپ قبلی بازیابی نمایید.
                            </Typography>

                            <Button
                                variant="contained"
                                color="success"
                                onClick={handleBackup}
                                fullWidth
                                startIcon={<BackupIcon />}
                                sx={{ mb: 2 }}
                            >
                                ایجاد بکاپ
                            </Button>

                            <Button
                                variant="contained"
                                color="warning"
                                onClick={handleRestoreBackup}
                                fullWidth
                                startIcon={<RestoreIcon />}
                            >
                                بازیابی از بکاپ
                            </Button>

                        </CardContent>
                    </Card>
                </Grid>

                {/* بکاپ خودکار */}
                <Grid item xs={12}>
                    <Card>
                        <CardContent>

                            <Box
                                display="flex"
                                alignItems="center"
                                gap={1}
                                mb={2}
                            >
                                <ScheduleIcon color="primary" />

                                <Typography variant="h6">
                                    بکاپ خودکار هفتگی
                                </Typography>
                            </Box>

                            <Divider sx={{ mb: 3 }} />

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 2 }}
                            >
                                تنظیم زمان‌بندی خودکار برای پشتیبان‌گیری
                                منظم از دیتابیس، در روز و ساعت مشخص.
                            </Typography>

                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={autoBackupSettings.enabled}
                                        onChange={(e) =>
                                            setAutoBackupSettings(prev => ({
                                                ...prev,
                                                enabled: e.target.checked
                                            }))
                                        }
                                    />
                                }
                                label="فعال‌سازی بکاپ خودکار"
                            />

                            {autoBackupSettings.enabled && (
                                <Box
                                    sx={{
                                        mt: 2,
                                        p: 2,
                                        bgcolor: 'action.hover',
                                        borderRadius: 1
                                    }}
                                >
                                    <Grid container spacing={2}>

                                        <Grid item xs={12} sm={4}>
                                            <FormControl fullWidth>
                                                <InputLabel>
                                                    روز هفته
                                                </InputLabel>

                                                <Select
                                                    value={autoBackupSettings.dayOfWeek}
                                                    onChange={(e) =>
                                                        setAutoBackupSettings(prev => ({
                                                            ...prev,
                                                            dayOfWeek: Number(e.target.value)
                                                        }))
                                                    }
                                                    label="روز هفته"
                                                >
                                                    <MenuItem value={0}>یکشنبه</MenuItem>
                                                    <MenuItem value={1}>دوشنبه</MenuItem>
                                                    <MenuItem value={2}>سه‌شنبه</MenuItem>
                                                    <MenuItem value={3}>چهارشنبه</MenuItem>
                                                    <MenuItem value={4}>پنجشنبه</MenuItem>
                                                    <MenuItem value={5}>جمعه</MenuItem>
                                                    <MenuItem value={6}>شنبه</MenuItem>
                                                </Select>
                                            </FormControl>
                                        </Grid>

                                        <Grid item xs={12} sm={4}>
                                            <TextField
                                                fullWidth
                                                type="number"
                                                label="ساعت (0-23)"
                                                value={autoBackupSettings.hour}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);

                                                    if (
                                                        e.target.value !== '' &&
                                                        Number.isInteger(val) &&
                                                        val >= 0 &&
                                                        val <= 23
                                                    ) {
                                                        setAutoBackupSettings(prev => ({
                                                            ...prev,
                                                            hour: val
                                                        }));
                                                    }
                                                }}
                                                inputProps={{
                                                    min: 0,
                                                    max: 23
                                                }}
                                            />
                                        </Grid>

                                        <Grid item xs={12} sm={4}>
                                            <TextField
                                                fullWidth
                                                type="number"
                                                label="دقیقه (0-59)"
                                                value={autoBackupSettings.minute}
                                                onChange={(e) => {
                                                    const val = Number(e.target.value);

                                                    if (
                                                        e.target.value !== '' &&
                                                        Number.isInteger(val) &&
                                                        val >= 0 &&
                                                        val <= 59
                                                    ) {
                                                        setAutoBackupSettings(prev => ({
                                                            ...prev,
                                                            minute: val
                                                        }));
                                                    }
                                                }}
                                                inputProps={{
                                                    min: 0,
                                                    max: 59
                                                }}
                                            />
                                        </Grid>

                                    </Grid>

                                    <FormHelperText sx={{ mt: 2 }}>
                                        بکاپ‌های خودکار در پوشه auto_backups
                                        با نام auto_backup_ تاریخ.zip ذخیره می‌شوند.
                                    </FormHelperText>

                                </Box>
                            )}

                            <Button
                                variant="outlined"
                                color="primary"
                                onClick={handleSaveAutoBackup}
                                fullWidth
                                startIcon={<SaveIcon />}
                                sx={{ mt: 2 }}
                            >
                                ذخیره تنظیمات بکاپ خودکار
                            </Button>

                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

            {/* پیام‌ها */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center'
                }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Box>
    );
};

export default SystemBackup;
