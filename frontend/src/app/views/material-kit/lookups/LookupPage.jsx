
import { useEffect, useState, useCallback } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import SaveIcon from "@mui/icons-material/Save";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import TranslateIcon from "@mui/icons-material/Translate";

import { useLookupService } from "../../../services/lookupService";

const LANGUAGES = [
  { code: "fa", label: "دری" },
  { code: "ps", label: "پشتو" },
  { code: "en", label: "English" },
];

const emptyTranslations = () => ({
  fa: { name: "", description: "" },
  ps: { name: "", description: "" },
  en: { name: "", description: "" },
});

const emptyGroupForm = () => ({
  code: "",
  sort_order: 0,
  translations: emptyTranslations(),
});

const emptyValueForm = () => ({
  code: "",
  sort_order: 0,
  parent_id: "",
  translations: emptyTranslations(),
});

const toTranslationArray = (translations) =>
  LANGUAGES.map(({ code }) => ({
    locale: code,
    name: translations[code].name.trim(),
    description: translations[code].description.trim() || null,
  })).filter((item) => item.name);

const getErrorMessage = (error) => {
  const data = error?.response?.data;

  if (data?.errors) {
    return Object.values(data.errors).flat().join(" ");
  }

  return data?.message || error?.message || "عملیات با خطا مواجه شد.";
};

export default function LookupPage() {
  const lookup = useLookupService();

  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [values, setValues] = useState([]);

  const [groupForm, setGroupForm] = useState(emptyGroupForm);
  const [valueForm, setValueForm] = useState(emptyValueForm);

  const [loading, setLoading] = useState(false);
  const [savingGroup, setSavingGroup] = useState(false);
  const [savingValue, setSavingValue] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const showError = (message) => {
    setError(message);
    setSuccess("");
  };

  const showSuccess = (message) => {
    setSuccess(message);
    setError("");
  };

  const loadGroups = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await lookup.getGroups();
      const list = response.data || [];

      setGroups(list);

      // حفظ گروه انتخاب‌شده در صورت موجود بودن
      if (selectedGroup) {
        const updated = list.find(
          (item) => item.id === selectedGroup.id
        );

        if (updated) {
          setSelectedGroup(updated);
        } else {
          setSelectedGroup(null);
          setValues([]);
        }
      }
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [lookup, selectedGroup]);

  const loadValues = async (group) => {
    setSelectedGroup(group);
    setValues([]);
    setError("");
    setSuccess("");

    try {
      const response = await lookup.getValues(group.code);
      setValues(response.data || []);
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    loadGroups();
    // بارگذاری اولیه
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateGroupTranslation = (locale, field, value) => {
    setGroupForm((previous) => ({
      ...previous,
      translations: {
        ...previous.translations,
        [locale]: {
          ...previous.translations[locale],
          [field]: value,
        },
      },
    }));
  };

  const updateValueTranslation = (locale, field, value) => {
    setValueForm((previous) => ({
      ...previous,
      translations: {
        ...previous.translations,
        [locale]: {
          ...previous.translations[locale],
          [field]: value,
        },
      },
    }));
  };

  const createGroup = async (event) => {
    event.preventDefault();

    setSavingGroup(true);
    setError("");
    setSuccess("");

    try {
      const translations = toTranslationArray(groupForm.translations);

      if (!groupForm.code.trim()) {
        throw new Error("کد گروه را وارد کنید.");
      }

      if (translations.length === 0) {
        throw new Error("حداقل نام گروه را به یک زبان وارد کنید.");
      }

      await lookup.createGroup({
        code: groupForm.code.trim().toLowerCase(),
        sort_order: Number(groupForm.sort_order) || 0,
        is_active: true,
        translations,
      });

      setGroupForm(emptyGroupForm());
      showSuccess("گروه جدید با موفقیت ایجاد شد.");

      await loadGroups();
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setSavingGroup(false);
    }
  };

  const createValue = async (event) => {
    event.preventDefault();

    if (!selectedGroup) {
      showError("ابتدا یک گروه را انتخاب کنید.");
      return;
    }

    setSavingValue(true);
    setError("");
    setSuccess("");

    try {
      const translations = toTranslationArray(valueForm.translations);

      if (!valueForm.code.trim()) {
        throw new Error("کد مقدار را وارد کنید.");
      }

      if (translations.length === 0) {
        throw new Error("حداقل نام مقدار را به یک زبان وارد کنید.");
      }

      await lookup.createValue(selectedGroup.code, {
        code: valueForm.code.trim().toLowerCase(),
        parent_id: valueForm.parent_id
          ? Number(valueForm.parent_id)
          : null,
        sort_order: Number(valueForm.sort_order) || 0,
        is_active: true,
        translations,
      });

      setValueForm(emptyValueForm());
      showSuccess("مقدار جدید با موفقیت ثبت شد.");

      await loadValues(selectedGroup);
      await loadGroups();
    } catch (err) {
      showError(getErrorMessage(err));
    } finally {
      setSavingValue(false);
    }
  };

  const deactivateValue = async (value) => {
    const confirmed = window.confirm(
      `آیا از غیرفعال‌کردن مقدار "${value.name || value.code}" مطمئن هستید؟`
    );

    if (!confirmed) return;

    try {
      await lookup.deleteValue(value.id);

      showSuccess("مقدار با موفقیت غیرفعال شد.");

      await loadValues(selectedGroup);
      await loadGroups();
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  const renderTranslationFields = (
    translations,
    onChange,
    prefix
  ) => (
    <Stack spacing={2}>
      {LANGUAGES.map((language) => (
        <Paper
          key={`${prefix}-${language.code}`}
          variant="outlined"
          sx={{ p: 2, borderRadius: 2 }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ mb: 2 }}
          >
            <TranslateIcon color="action" fontSize="small" />
            <Typography fontWeight={700}>
              {language.label}
            </Typography>
          </Stack>

          <Stack spacing={2}>
            <TextField
              fullWidth
              size="small"
              label={`نام به ${language.label}`}
              value={translations[language.code].name}
              onChange={(event) =>
                onChange(
                  language.code,
                  "name",
                  event.target.value
                )
              }
            />

            <TextField
              fullWidth
              size="small"
              multiline
              minRows={2}
              label={`توضیحات به ${language.label}`}
              value={translations[language.code].description}
              onChange={(event) =>
                onChange(
                  language.code,
                  "description",
                  event.target.value
                )
              }
            />
          </Stack>
        </Paper>
      ))}
    </Stack>
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, direction: "rtl" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800}>
            مدیریت اطلاعات مرجع (Lookup)
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            مدیریت گروه‌ها و مقادیر چندزبانه سیستم
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={loadGroups}
          disabled={loading}
        >
          تازه‌سازی
        </Button>
      </Stack>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccess("")}
        >
          {success}
        </Alert>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(280px, 0.8fr) minmax(0, 1.7fr)",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        {/* ایجاد گروه */}
        <Paper sx={{ p: 3, borderRadius: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <AddIcon color="primary" />
            <Typography variant="h6" fontWeight={700}>
              ایجاد گروه جدید
            </Typography>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Box component="form" onSubmit={createGroup}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                size="small"
                required
                label="کد گروه"
                placeholder="مثلاً material_types"
                value={groupForm.code}
                onChange={(event) =>
                  setGroupForm((prev) => ({
                    ...prev,
                    code: event.target.value,
                  }))
                }
                helperText="فقط حروف انگلیسی، عدد، خط تیره و زیرخط"
              />

              <TextField
                fullWidth
                size="small"
                type="number"
                label="ترتیب نمایش"
                value={groupForm.sort_order}
                onChange={(event) =>
                  setGroupForm((prev) => ({
                    ...prev,
                    sort_order: event.target.value,
                  }))
                }
              />

              <Typography fontWeight={700}>
                ترجمه‌های گروه
              </Typography>

              {renderTranslationFields(
                groupForm.translations,
                updateGroupTranslation,
                "group"
              )}

              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={savingGroup}
                fullWidth
              >
                {savingGroup ? "در حال ثبت..." : "ثبت گروه"}
              </Button>
            </Stack>
          </Box>
        </Paper>

        {/* گروه‌ها و مقادیر */}
        <Stack spacing={3}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              گروه‌های ثبت‌شده
            </Typography>

            <Divider sx={{ my: 2 }} />

            {loading ? (
              <Box sx={{ textAlign: "center", py: 3 }}>
                <CircularProgress />
              </Box>
            ) : groups.length === 0 ? (
              <Alert severity="info">
                هنوز هیچ گروهی ثبت نشده است.
              </Alert>
            ) : (
              <Stack spacing={1}>
                {groups.map((group) => {
                  const isSelected =
                    selectedGroup?.id === group.id;

                  return (
                    <Paper
                      key={group.id}
                      variant="outlined"
                      onClick={() => loadValues(group)}
                      sx={{
                        p: 2,
                        cursor: "pointer",
                        borderRadius: 2,
                        borderColor: isSelected
                          ? "primary.main"
                          : "divider",
                        bgcolor: isSelected
                          ? "action.selected"
                          : "background.paper",
                        "&:hover": {
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        spacing={1}
                      >
                        <Box>
                          <Typography fontWeight={700}>
                            {group.translations?.find(
                              (item) => item.locale === "fa"
                            )?.name ||
                              group.translations?.[0]?.name ||
                              group.code}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            {group.code}
                          </Typography>
                        </Box>

                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1}
                        >
                          <Chip
                            size="small"
                            label={`${group.values_count ?? 0} مقدار`}
                          />

                          <Chip
                            size="small"
                            color={
                              group.is_active ? "success" : "default"
                            }
                            label={
                              group.is_active ? "فعال" : "غیرفعال"
                            }
                          />
                        </Stack>
                      </Stack>
                    </Paper>
                  );
                })}
              </Stack>
            )}
          </Paper>

          {selectedGroup && (
            <>
              {/* افزودن مقدار */}
              <Paper sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                  افزودن مقدار به گروه: {selectedGroup.code}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box component="form" onSubmit={createValue}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      required
                      size="small"
                      label="کد مقدار"
                      placeholder="مثلاً cement"
                      value={valueForm.code}
                      onChange={(event) =>
                        setValueForm((prev) => ({
                          ...prev,
                          code: event.target.value,
                        }))
                      }
                    />

                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="ترتیب نمایش"
                      value={valueForm.sort_order}
                      onChange={(event) =>
                        setValueForm((prev) => ({
                          ...prev,
                          sort_order: event.target.value,
                        }))
                      }
                    />

                    <TextField
                      select
                      fullWidth
                      size="small"
                      label="مقدار والد (اختیاری)"
                      value={valueForm.parent_id}
                      onChange={(event) =>
                        setValueForm((prev) => ({
                          ...prev,
                          parent_id: event.target.value,
                        }))
                      }
                    >
                      <MenuItem value="">بدون والد</MenuItem>

                      {values.map((item) => (
                        <MenuItem
                          key={item.id}
                          value={item.id}
                        >
                          {item.name || item.code}
                        </MenuItem>
                      ))}
                    </TextField>

                    <Typography fontWeight={700}>
                      ترجمه‌های مقدار
                    </Typography>

                    {renderTranslationFields(
                      valueForm.translations,
                      updateValueTranslation,
                      "value"
                    )}

                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<AddIcon />}
                      disabled={savingValue}
                      fullWidth
                    >
                      {savingValue
                        ? "در حال ثبت..."
                        : "افزودن مقدار"}
                    </Button>
                  </Stack>
                </Box>
              </Paper>

              {/* فهرست مقادیر */}
              <Paper sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                  مقادیر گروه
                </Typography>

                <Divider sx={{ my: 2 }} />

                {values.length === 0 ? (
                  <Alert severity="info">
                    هنوز مقداری برای این گروه ثبت نشده است.
                  </Alert>
                ) : (
                  <Stack spacing={1}>
                    {values.map((value) => (
                      <Paper
                        key={value.id}
                        variant="outlined"
                        sx={{ p: 2, borderRadius: 2 }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          spacing={2}
                        >
                          <Box>
                            <Typography fontWeight={700}>
                              {value.translations?.find(
                                (item) => item.locale === "fa"
                              )?.name ||
                                value.translations?.[0]?.name ||
                                value.code}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {value.code}
                            </Typography>

                            <Stack
                              direction="row"
                              spacing={0.5}
                              sx={{ mt: 1 }}
                            >
                              {value.translations?.map((translation) => (
                                <Chip
                                  key={translation.locale}
                                  size="small"
                                  variant="outlined"
                                  label={translation.locale}
                                />
                              ))}
                            </Stack>
                          </Box>

                          <Button
                            color="error"
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteOutlineIcon />}
                            onClick={() => deactivateValue(value)}
                          >
                            غیرفعال‌سازی
                          </Button>
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                )}
              </Paper>
            </>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
