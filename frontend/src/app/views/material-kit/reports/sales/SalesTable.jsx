import { useEffect, useState, useMemo, useRef } from "react";
import { useAuth } from "app/contexts/AuthContext";
import ReportLayout from "../../../../../components/ReportLayout";
import {
  Box,
  Card,
  Grid,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  CircularProgress,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
} from "@mui/material";

export default function SalesTable() {
  const { api, user, loading: authLoading } = useAuth();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Search filters
  const [searchText, setSearchText] = useState("");
  const [searchDate, setSearchDate] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // جلوگیری از اجرای مکرر در صورت تغییر identity شیء api
  const apiRef = useRef(api);
  useEffect(() => {
    apiRef.current = api;
  }, [api]);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setError("❌ لطفاً ابتدا وارد سیستم شوید");
      setData([]);
      return;
    }

    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await apiRef.current.get("/sales-view");

        // نرمال‌سازی: اگر پاسخ داخل data یا rows باشد
        const payload = res?.data;
        const apiData = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.rows)
          ? payload.rows
          : [];

        if (!cancelled) {
          setData(apiData);
          if (apiData.length === 0) {
            setError("هیچ داده‌ای یافت نشد");
          }
        }
      } catch (err) {
        if (cancelled) return;

        const status = err?.response?.status;
        const serverMsg =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message;

        console.error("Sales fetch error:", {
          status,
          serverMsg,
          data: err?.response?.data,
          url: err?.config?.url,
          baseURL: err?.config?.baseURL,
        });

        if (status === 401 || status === 403) {
          setError("❌ دسترسی غیرمجاز — لطفاً دوباره وارد شوید");
        } else if (status === 404) {
          setError("❌ مسیر /sales-view یافت نشد (بررسی baseURL یا روت بک‌اند)");
        } else if (status >= 500) {
          setError(`❌ خطای سرور (${status})${serverMsg ? `: ${serverMsg}` : ""}`);
        } else if (!err?.response) {
          setError("❌ عدم اتصال به سرور — شبکه یا CORS را بررسی کنید");
        } else {
          setError(`خطا در دریافت داده‌ها (${status})${serverMsg ? `: ${serverMsg}` : ""}`);
        }
        setData([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchText, searchDate, itemsPerPage]);

  // Filter data
  const filteredData = useMemo(() => {
    let filtered = data;

    if (searchText.trim()) {
      const lowerSearch = searchText.toLowerCase();
      filtered = filtered.filter((item) => {
        const cn = item.customer_name ?? item.customer ?? "";
        const dn = item.doctor_name ?? item.doctor ?? "";
        const gn = item.gen_name ?? item.medication_name ?? item.med_name ?? "";
        return (
          String(cn).toLowerCase().includes(lowerSearch) ||
          String(dn).toLowerCase().includes(lowerSearch) ||
          String(gn).toLowerCase().includes(lowerSearch)
        );
      });
    }

    if (searchDate) {
      filtered = filtered.filter((item) => {
        const d = item.journal_date ?? item.date ?? "";
        return String(d).includes(searchDate);
      });
    }

    return filtered;
  }, [data, searchText, searchDate]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleClearFilters = () => {
    setSearchText("");
    setSearchDate("");
    setCurrentPage(1);
  };

  const formatAmount = (val) => {
    const n = Number(val);
    if (Number.isNaN(n)) return val ?? "-";
    return n.toLocaleString("fa-IR");
  };

  if (authLoading) {
    return (
      <ReportLayout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
          <CircularProgress />
          <Typography mr={1}>در حال بارگذاری...</Typography>
        </Box>
      </ReportLayout>
    );
  }

  return (
    <ReportLayout>
      <Box p={3} dir="rtl">
        <Typography variant="h4" textAlign="center" gutterBottom>
          گزارش فروش
        </Typography>

        {/* Filter Card */}
        <Card sx={{ p: 3 }}>
          <Grid container spacing={2} alignItems="flex-end">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="جستجو (مشتری / دکتر / دارو)"
                variant="outlined"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="نام مشتری، دکتر یا دارو..."
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="تاریخ"
                variant="outlined"
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <Button variant="outlined" fullWidth onClick={handleClearFilters}>
                پاک کردن
              </Button>
            </Grid>
          </Grid>
        </Card>

        {/* Loading */}
        {loading && (
          <Box display="flex" justifyContent="center" alignItems="center" mt={4}>
            <CircularProgress size={28} />
            <Typography mr={1}>در حال دریافت داده‌ها...</Typography>
          </Box>
        )}

        {/* Error */}
        {!loading && error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}

        {/* Table Card */}
        <Card sx={{ mt: 3 }}>
          {!loading && filteredData.length === 0 ? (
            <Typography align="center" p={3}>
              داده‌ای موجود نیست ❗
            </Typography>
          ) : (
            <>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>تاریخ</TableCell>
                    <TableCell>مشتری</TableCell>
                    <TableCell>دکتر</TableCell>
                    <TableCell>دارو</TableCell>
                    <TableCell>مبلغ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedData.map((item, idx) => (
                    <TableRow key={item.id ?? `${item.journal_date ?? ""}-${idx}`}>
                      <TableCell>{item.journal_date ?? item.date ?? "-"}</TableCell>
                      <TableCell>{item.customer_name ?? item.customer ?? "-"}</TableCell>
                      <TableCell>{item.doctor_name ?? item.doctor ?? "-"}</TableCell>
                      <TableCell>
                        {item.gen_name ?? item.medication_name ?? item.med_name ?? "-"}
                      </TableCell>
                      <TableCell>{formatAmount(item.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination Controls */}
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                gap={2}
                mt={2}
                mb={2}
                flexWrap="wrap"
              >
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  shape="rounded"
                  sx={{
                    "& .MuiPaginationItem-root": {
                      backgroundColor: "#ffffff",
                      color: "#333",
                      border: "1px solid #ccc",
                    },
                    "& .MuiPaginationItem-root:hover": {
                      backgroundColor: "#e3f2fd",
                    },
                    "& .MuiPaginationItem-page.Mui-selected": {
                      backgroundColor: "#1976d2",
                      color: "#fff",
                      border: "1px solid #1976d2",
                      fontWeight: "bold",
                    },
                    "& .MuiPaginationItem-ellipsis": {
                      color: "#333",
                    },
                  }}
                />
                <FormControl size="small" sx={{ minWidth: 110 }}>
                  <InputLabel id="items-per-page-label">ردیف در صفحه</InputLabel>
                  <Select
                    labelId="items-per-page-label"
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    label="ردیف در صفحه"
                  >
                    <MenuItem value={5}>۵</MenuItem>
                    <MenuItem value={10}>۱۰</MenuItem>
                    <MenuItem value={25}>۲۵</MenuItem>
                    <MenuItem value={50}>۵۰</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </>
          )}
        </Card>
      </Box>
    </ReportLayout>
  );
}