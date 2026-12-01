import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { PageTransition } from "../components/ui/PageTransition";
import { PageHeader } from "../components/ui/PageHeader";
import { GalleryCard } from "../components/cards/GalleryCard";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { FilterChips } from "../components/ui/FilterChips";
import { inputClass, labelClass } from "../components/ui/styles";
import {
  gallery,
  fields,
  getSeasonsByField,
  getSeasonById,
  getFieldName,
  addGalleryItem,
  removeGalleryItem,
  uploadGalleryImage,
  useDataVersion,
} from "../data";
import { formatDate } from "../utils/format";
import type { GalleryItem } from "../types";
import { isSupabaseConfigured } from "../lib/supabase";
import {
  compressImage,
  fileToDataUrl,
  normalizeImageUrl,
} from "../utils/image";

interface FormValues {
  fieldId: string;
  seasonId: string;
  date: string;
  title: string;
  stage: string;
  imageUrl: string;
  notes: string;
}

// Urutan dokumentasi: foto paling baru di atas (tanggal terbaru -> terlama).
// Tanggal sama diurutkan stabil lewat id (id lebih besar = lebih baru).
const byDateDesc = (a: GalleryItem, b: GalleryItem) => {
  const d = +new Date(b.date) - +new Date(a.date);
  if (!Number.isNaN(d) && d !== 0) return d;
  return b.id.localeCompare(a.id);
};

export default function GrowthGallery() {
  useDataVersion();
  const [fieldId, setFieldId] = useState<string>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [open, setOpen] = useState(false);
  const items = gallery
    .filter((g) => fieldId === "all" || g.fieldId === fieldId)
    .sort(byDateDesc);

  return (
    <PageTransition>
      <PageHeader
        title="Growth Gallery"
        description="Dokumentasi visual pertumbuhan tanaman antar fase."
        actions={
          <Button onClick={() => setOpen(true)}>
            <FiPlus size={16} /> Tambah Foto
          </Button>
        }
      />

      <div className="mb-6">
        <FilterChips
          label="Filter lahan"
          value={fieldId}
          onChange={setFieldId}
          options={[
            { value: "all", label: "Semua", count: gallery.length },
            ...fields.map((f) => ({
              value: f.id,
              label: f.name,
              count: gallery.filter((g) => g.fieldId === f.id).length,
            })),
          ]}
        />
      </div>

      {items.length ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="group relative">
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Hapus foto ini? Tindakan ini tidak bisa dibatalkan.",
                    )
                  ) {
                    removeGalleryItem(item.id);
                  }
                }}
                aria-label="Hapus foto"
                className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-slate-500 opacity-0 shadow-sm backdrop-blur transition hover:text-red-600 focus:opacity-100 group-hover:opacity-100"
              >
                <FiTrash2 size={14} />
              </button>
              <GalleryCard item={item} onClick={() => setActive(item)} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Belum ada foto"
          description="Unggah foto perkembangan tanaman untuk melihat dokumentasi visual per fase."
          action={
            <Button onClick={() => setOpen(true)}>
              <FiPlus size={16} /> Tambah Foto
            </Button>
          }
        />
      )}

      <Modal
        isOpen={active !== null}
        onClose={() => setActive(null)}
        title={active?.title}
        size="lg"
      >
        {active && (
          <div className="space-y-4">
            <img
              src={normalizeImageUrl(active.imageUrl)}
              alt={active.title}
              className="w-full rounded-xl"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium text-ink dark:text-white">
                {getFieldName(active.fieldId)}
              </span>
              <span className="text-ink-muted dark:text-white/55">
                {formatDate(active.date)} · Fase {active.stage}
              </span>
            </div>
            {active.notes ? (
              <p className="text-sm leading-relaxed text-ink-muted dark:text-white/65">
                {active.notes}
              </p>
            ) : null}
          </div>
        )}
      </Modal>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Tambah Foto">
        <GalleryForm onDone={() => setOpen(false)} />
      </Modal>
    </PageTransition>
  );
}

function GalleryForm({ onDone }: { onDone: () => void }) {
  const { register, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      fieldId: fields[0]?.id ?? "",
      seasonId: "",
      date: new Date().toISOString().slice(0, 10),
      stage: "Vegetatif",
      imageUrl: "",
    },
  });
  const fid = watch("fieldId");
  const seasonOptions = fid ? getSeasonsByField(fid) : [];
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (v: FormValues) => {
    const season = getSeasonById(v.seasonId);
    if (!season) return;
    setErr("");

    const rawInputUrl = v.imageUrl.trim();
    let finalUrl = normalizeImageUrl(rawInputUrl);
    if (rawInputUrl && !finalUrl && !file) {
      setErr("URL gambar tidak valid. Gunakan tautan https:// yang aman.");
      return;
    }

    if (file) {
      if (file.size > 15_000_000) {
        setErr("File terlalu besar (maks 15MB sebelum kompresi).");
        return;
      }
      try {
        setBusy(true);
        // Kompres sampai <= 1MB
        const compressed = await compressImage(file, { maxBytes: 1_000_000 });
        if (compressed.size > 1_000_000) {
          setErr("Gambar masih > 1MB setelah dikompres. Pilih gambar lain.");
          setBusy(false);
          return;
        }
        finalUrl = isSupabaseConfigured
          ? await uploadGalleryImage(compressed)
          : await fileToDataUrl(compressed);
      } catch (e) {
        setErr("Gagal mengunggah gambar: " + (e as Error).message);
        setBusy(false);
        return;
      }
      setBusy(false);
    }

    addGalleryItem({
      seasonId: v.seasonId,
      fieldId: season.fieldId,
      date: v.date,
      title: v.title,
      stage: v.stage,
      imageUrl:
        finalUrl || "https://picsum.photos/seed/" + Date.now() + "/640/480",
      notes: v.notes,
    });
    onDone();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Lahan</label>
          <select className={inputClass} {...register("fieldId")}>
            {fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Musim</label>
          <select
            className={inputClass}
            {...register("seasonId", { required: true })}
          >
            <option value="">— pilih musim —</option>
            {seasonOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.year} · {s.crop}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass}>Judul</label>
        <input
          className={inputClass}
          placeholder="mis. Tunas mulai tumbuh"
          {...register("title", { required: true })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Fase</label>
          <input
            className={inputClass}
            placeholder="mis. Vegetatif"
            {...register("stage")}
          />
        </div>
        <div>
          <label className={labelClass}>Tanggal</label>
          <input type="date" className={inputClass} {...register("date")} />
        </div>
      </div>
      <div>
        <label className={labelClass}>
          Link Google Drive / URL gambar (opsional)
        </label>
        <input
          className={inputClass}
          placeholder="Tempel link Drive (set 'Anyone with the link')"
          {...register("imageUrl")}
        />
      </div>
      <div>
        <label className={labelClass}>
          Atau upload dari perangkat (maks 1MB, dikompres otomatis)
        </label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className={inputClass}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {file && (
          <p className="mt-1.5 text-xs text-ink-muted dark:text-white/55">
            {file.name} · {(file.size / 1024).toFixed(0)} KB
          </p>
        )}
      </div>
      {err && <p className="text-xs text-red-600 dark:text-[#E97366]">{err}</p>}
      <div>
        <label className={labelClass}>Catatan</label>
        <textarea rows={2} className={inputClass} {...register("notes")} />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button type="submit" disabled={busy}>
          {busy ? "Mengunggah..." : "Simpan Foto"}
        </Button>
      </div>
    </form>
  );
}
