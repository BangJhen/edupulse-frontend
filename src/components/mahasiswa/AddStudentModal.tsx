"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { api } from "@/lib/api";
import type { TipeMahasiswa } from "@/types/akademik";

interface AddStudentModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function AddStudentModal({ open, onClose, onCreated }: AddStudentModalProps) {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [semester, setSemester] = useState(5);
  const [tipe, setTipe] = useState<TipeMahasiswa>("REGULER");
  const [jalurMasuk, setJalurMasuk] = useState("SNBT");
  const [jenisBeasiswa, setJenisBeasiswa] = useState("Beasiswa Unggulan Telkom");
  const [ipkMinimumSyarat, setIpkMinimumSyarat] = useState(3.25);
  const [totalPertemuan, setTotalPertemuan] = useState(14);
  const [jumlahHadir, setJumlahHadir] = useState(12);
  const [jumlahIzin, setJumlahIzin] = useState(1);
  const [jumlahSakit, setJumlahSakit] = useState(0);
  const [jumlahAlpa, setJumlahAlpa] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.createStudent({
        nim: nim.trim(),
        nama: nama.trim(),
        semester,
        tipe,
        jalurMasuk: tipe === "REGULER" ? jalurMasuk : undefined,
        jenisBeasiswa: tipe === "BEASISWA" ? jenisBeasiswa : undefined,
        ipkMinimumSyarat: tipe === "BEASISWA" ? ipkMinimumSyarat : undefined,
        totalPertemuan,
        jumlahHadir,
        jumlahIzin,
        jumlahSakit,
        jumlahAlpa,
      });
      setNim("");
      setNama("");
      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mendaftarkan mahasiswa.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-lg border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">
            Registrasi Mahasiswa Baru
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
            aria-label="Tutup modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {error}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">NIM</label>
              <input
                type="text"
                required
                placeholder="103052400099"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Semester Aktif
              </label>
              <input
                type="number"
                min={1}
                max={14}
                required
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Nadia Kusuma"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Kategori Mahasiswa (Inheritance Subclass)
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(["REGULER", "BEASISWA"] as TipeMahasiswa[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTipe(option)}
                  className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                    tipe === option
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {option === "REGULER" ? "Mahasiswa Reguler" : "Mahasiswa Beasiswa"}
                </button>
              ))}
            </div>
          </div>

          {tipe === "REGULER" ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Jalur Masuk
              </label>
              <input
                type="text"
                value={jalurMasuk}
                onChange={(e) => setJalurMasuk(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Jenis Beasiswa
                </label>
                <input
                  type="text"
                  value={jenisBeasiswa}
                  onChange={(e) => setJenisBeasiswa(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Syarat IPK Minimum
                </label>
                <input
                  type="number"
                  step="0.05"
                  min={2.0}
                  max={4.0}
                  value={ipkMinimumSyarat}
                  onChange={(e) => setIpkMinimumSyarat(Number(e.target.value))}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-700">
              Data Presensi Awal (Composition: Presensi)
            </p>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {[
                { label: "Total", val: totalPertemuan, set: setTotalPertemuan },
                { label: "Hadir", val: jumlahHadir, set: setJumlahHadir },
                { label: "Izin", val: jumlahIzin, set: setJumlahIzin },
                { label: "Sakit", val: jumlahSakit, set: setJumlahSakit },
                { label: "Alpa", val: jumlahAlpa, set: setJumlahAlpa },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[11px] text-slate-500">{f.label}</label>
                  <input
                    type="number"
                    min={0}
                    value={f.val}
                    onChange={(e) => f.set(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : "Simpan Mahasiswa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
