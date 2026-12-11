import type {
  AddKomponenNilaiPayload,
  CreateMataKuliahPayload,
  CreateStudentPayload,
  DashboardSummary,
  MataKuliahItem,
  ReportPreview,
  StudentDetail,
  StudentSummary,
  UpdatePresensiPayload,
} from "@/types/akademik";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api/v1";

export class ApiError extends Error {
  status: number;
  detail?: string;

  constructor(message: string, status: number, detail?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      `Tidak dapat terhubung ke backend Java (${API_BASE_URL}). Pastikan server Spring Boot berjalan di port 8080.`,
      0
    );
  }

  if (!response.ok) {
    let message = `Permintaan gagal (${response.status})`;
    let detail: string | undefined;

    try {
      const problem = await response.json();
      detail = problem.detail || problem.message;
      if (problem.errors && typeof problem.errors === "object") {
        const fieldMessages = Object.values(problem.errors).join("; ");
        detail = fieldMessages || detail;
      }
      message = detail || problem.title || message;
    } catch {
      // Ignore JSON parse error on non-JSON responses
    }

    throw new ApiError(message, response.status, detail);
  }

  return (await response.json()) as T;
}

export const api = {
  getDashboard(): Promise<DashboardSummary> {
    return request<DashboardSummary>("/dashboard");
  },

  getStudents(params?: { sortBy?: string; risk?: string }): Promise<StudentSummary[]> {
    const query = new URLSearchParams();
    if (params?.sortBy) query.set("sortBy", params.sortBy);
    if (params?.risk && params.risk !== "ALL") query.set("risk", params.risk);
    const qs = query.toString();
    return request<StudentSummary[]>(`/mahasiswa${qs ? `?${qs}` : ""}`);
  },

  getStudentDetail(nim: string): Promise<StudentDetail> {
    return request<StudentDetail>(`/mahasiswa/${encodeURIComponent(nim)}`);
  },

  createStudent(payload: CreateStudentPayload): Promise<StudentDetail> {
    return request<StudentDetail>("/mahasiswa", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updatePresensi(nim: string, payload: UpdatePresensiPayload): Promise<StudentDetail> {
    return request<StudentDetail>(`/mahasiswa/${encodeURIComponent(nim)}/presensi`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  addKomponenNilai(nim: string, payload: AddKomponenNilaiPayload): Promise<StudentDetail> {
    return request<StudentDetail>(`/mahasiswa/${encodeURIComponent(nim)}/nilai`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getMataKuliah(): Promise<MataKuliahItem[]> {
    return request<MataKuliahItem[]>("/matakuliah");
  },

  createMataKuliah(payload: CreateMataKuliahPayload): Promise<MataKuliahItem> {
    return request<MataKuliahItem>("/matakuliah", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getReportPreview(format: "txt" | "csv"): Promise<ReportPreview> {
    return request<ReportPreview>(`/reports/preview?format=${format}`);
  },

  getReportExportUrl(format: "txt" | "csv"): string {
    return `${API_BASE_URL}/reports/export?format=${format}`;
  },
};
