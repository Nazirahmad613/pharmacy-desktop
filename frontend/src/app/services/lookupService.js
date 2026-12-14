
import { useAuth } from "../contexts/AuthContext";

/**
 * Universal Lookup API Service
 */
export const useLookupService = () => {
    const { api } = useAuth();

    // دریافت تمام گروه‌ها
    const getGroups = async () => {
        const response = await api.get("/lookups/groups");
        return response.data;
    };

    // ایجاد گروه جدید
    const createGroup = async (data) => {
        const response = await api.post("/lookups/groups", data);
        return response.data;
    };

    // ویرایش گروه
    const updateGroup = async (code, data) => {
        const response = await api.put(
            `/lookups/groups/${encodeURIComponent(code)}`,
            data
        );
        return response.data;
    };

    // دریافت مقادیر یک گروه
    const getValues = async (groupCode) => {
        const response = await api.get(
            `/lookups/groups/${encodeURIComponent(groupCode)}/values`
        );
        return response.data;
    };

    // افزودن مقدار جدید
    const createValue = async (groupCode, data) => {
        const response = await api.post(
            `/lookups/groups/${encodeURIComponent(groupCode)}/values`,
            data
        );
        return response.data;
    };

    // ویرایش مقدار
    const updateValue = async (id, data) => {
        const response = await api.put(`/lookups/values/${id}`, data);
        return response.data;
    };

    // غیرفعال‌کردن مقدار
    const deleteValue = async (id) => {
        const response = await api.delete(`/lookups/values/${id}`);
        return response.data;
    };

    return {
        getGroups,
        createGroup,
        updateGroup,
        getValues,
        createValue,
        updateValue,
        deleteValue,
    };
};
