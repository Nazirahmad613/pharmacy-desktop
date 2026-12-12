// src/app/pages/laboratory/LabResults.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, Chip, CircularProgress, Alert, IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ScienceIcon from "@mui/icons-material/Science";
import VisibilityIcon from "@mui/icons-material/Visibility";

const toFaNumber = (n) => {
  if (n === null || n === undefined) return "-";
  return Number(n).toLocaleString("fa-AF");
};

export default function LabResults() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:8000/api/laboratory-requests/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) throw new Error("خطا در دریافت داده‌ها");

      const result = await response.json();
      let allRequests = [];

      if (result.success) {
        if (Array.isArray(result.data)) {
          allRequests = result.data;
        } else if (result.data?.all_requests && Array.isArray(result.data.all_requests)) {
          allRequests = result.data.all_requests;
        }
      }

      const paidRequests = allRequests.filter((r) => r.has_fee === true);
      setRequests(paidRequests);
      setError(null);
    } catch (err) {
      console.error("❌ خطا:", err);
      setError("خطا در دریافت اطلاعات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 5 }} dir="rtl" style={{ direction: "rtl" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }} dir="rtl" style={{ direction: "rtl" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <IconButton
          onClick={() => navigate("/material/lab-hematology")}
          sx={{ color: "#2563eb" }}
        >
          <ArrowBackIcon />
        </IconButton>
        <ScienceIcon sx={{ fontSize: 40, color: "#0891b2" }} />
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#111827" }}>
          📄 ثبت نتایج آزمایش
        </Typography>
        <Chip
          label={`${toFaNumber(requests.filter((r) => r.status !== "completed").length)} در انتظار`}
          color="warning"
          size="small"
          sx={{ ml: 2 }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {requests.length === 0 ? (
        <Paper sx={{ p: 5, textAlign: "center", bgcolor: "#ffffff", borderRadius: "12px" }}>
          <Typography variant="h6" sx={{ color: "#4b5563" }}>هیچ درخواستی یافت نشد</Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper} sx={{ bgcolor: "#ffffff", borderRadius: "12px" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#f3f4f6" }}>
                <TableCell align="center" sx={{ color: "#111827", fontWeight: "bold", textAlign: "center !important" }}>#</TableCell>
                <TableCell align="center" sx={{ color: "#111827", fontWeight: "bold", textAlign: "center !important" }}>نام بیمار</TableCell>
                <TableCell align="center" sx={{ color: "#111827", fontWeight: "bold", textAlign: "center !important" }}>نوع تست</TableCell>
                <TableCell align="center" sx={{ color: "#111827", fontWeight: "bold", textAlign: "center !important" }}>وضعیت</TableCell>
                <TableCell align="center" sx={{ color: "#111827", fontWeight: "bold", textAlign: "center !important" }}>عملیات</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests.map((req, index) => (
                <TableRow key={req.id} sx={{ "&:hover": { bgcolor: "#eff6ff" } }}>
                  <TableCell align="center" sx={{ color: "#4b5563", textAlign: "center !important" }}>{toFaNumber(index + 1)}</TableCell>
                  <TableCell align="center" sx={{ color: "#111827", textAlign: "center !important" }}>{req.patient_name || "نامشخص"}</TableCell>
                  <TableCell align="center" sx={{ color: "#4b5563", textAlign: "center !important" }}>{req.test_name || req.test_type}</TableCell>
                  <TableCell align="center" sx={{ textAlign: "center !important" }}>
                    <Chip
                      label={req.status === "completed" ? "تکمیل شده" : "در انتظار"}
                      color={req.status === "completed" ? "success" : "warning"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center" sx={{ textAlign: "center !important" }}>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<VisibilityIcon />}
                      onClick={() => navigate(`/material/lab-request-detail/${req.id}`)}
                      sx={{ bgcolor: "#2563eb", "&:hover": { bgcolor: "#1d4ed8" } }}
                    >
                      مشاهده و ثبت
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}