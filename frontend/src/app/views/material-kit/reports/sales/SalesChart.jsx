import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function SalesChart() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("daily");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchChart = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:8000/api/sales/chart", {
        params: { type, date },
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      // ✅ استخراج آرایه از هر شکلی که سرور برگرداند
      let payload = res?.data;

      // اگر { success, data } برگشت، data را بگیر
      if (payload && !Array.isArray(payload) && Array.isArray(payload.data)) {
        payload = payload.data;
      }

      // اگر هنوز آرایه نیست، آرایه خالی
      const arr = Array.isArray(payload) ? payload : [];

      // ✅ نرمال‌سازی داده‌ها (پشتیبانی از نام‌های مختلف ستون‌ها)
      const normalized = arr
        .map((row) => ({
          date: row.date ?? row.journal_date ?? row.report_date ?? "",
          total: Number(row.total ?? row.amount ?? row.net_sales ?? 0),
        }))
        .filter((row) => row.date); // حذف ردیف‌های بدون تاریخ

      setData(normalized);
    } catch (err) {
      console.error("SalesChart fetch error:", err);
      setData([]);
      setError("خطا در دریافت داده نمودار فروش");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, date]);

  // ✅ اطمینان: data همیشه آرایه است
  const safeData = Array.isArray(data) ? data : [];

  return (
    <div style={{ maxWidth: "100%", padding: "0 10px" }}>
      <h2>گزارش فروش به شکل گراف</h2>

      {/* فیلترها با قابلیت wrap */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="daily">روزانه</option>
          <option value="monthly">ماهانه</option>
          <option value="yearly">سالانه</option>
        </select>

        {type === "daily" && (
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        )}
        {type === "monthly" && (
          <input
            type="month"
            value={date.slice(0, 7)}
            onChange={(e) => setDate(e.target.value + "-01")}
          />
        )}
        {type === "yearly" && (
          <input
            type="number"
            placeholder="سال"
            value={date.slice(0, 4)}
            onChange={(e) => setDate(e.target.value + "-01-01")}
          />
        )}
      </div>

      {/* حالت‌های خطا و بارگذاری و خالی */}
      {loading && (
        <div style={{ textAlign: "center", padding: 20, color: "#64748b" }}>
          در حال بارگذاری نمودار...
        </div>
      )}

      {error && !loading && (
        <div style={{ textAlign: "center", padding: 20, color: "#dc2626" }}>
          {error}
        </div>
      )}

      {!loading && !error && safeData.length === 0 && (
        <div style={{ textAlign: "center", padding: 20, color: "#64748b" }}>
          داده‌ای برای نمایش نمودار موجود نیست
        </div>
      )}

      {/* نمودار در یک ظرف با اسکرول افقی و حداکثر عرض */}
      {!loading && !error && safeData.length > 0 && (
        <div style={{ width: "100%", overflowX: "auto" }}>
          <div style={{ minWidth: "300px", maxWidth: "600px", margin: "0 auto" }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={safeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    new Intl.NumberFormat("fa-AF").format(Number(value))
                  }
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#8884d8"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}