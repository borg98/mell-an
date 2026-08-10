"use client";

import { useState } from "react";
import type { Rsvp } from "@/lib/supabase/types";

type Props = {
  rsvps: Rsvp[];
};

type SortKey =
  | "first_name"
  | "last_name"
  | "email"
  | "friday"
  | "saturday"
  | "cannot_attend"
  | "food_preferences"
  | "song"
  | "notes"
  | "created_at";

type SortDir = "asc" | "desc";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "first_name", label: "Förnamn" },
  { key: "last_name", label: "Efternamn" },
  { key: "email", label: "E-post" },
  { key: "friday", label: "Fredag" },
  { key: "saturday", label: "Lördag" },
  { key: "cannot_attend", label: "Kan inte" },
  { key: "food_preferences", label: "Matpreferenser" },
  { key: "song", label: "Önskelåt" },
  { key: "notes", label: "Övrigt" },
  { key: "created_at", label: "Inskickad" },
];

function formatSong(rsvp: Rsvp): string {
  const title = rsvp.song_title?.trim() ?? "";
  const artist = rsvp.song_artist?.trim() ?? "";
  if (title && artist) return `${title} – ${artist}`;
  return title || artist;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("sv-SE", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function yesNo(value: boolean): string {
  return value ? "Ja" : "Nej";
}

function cannotAttendLabel(value: boolean): string {
  return value ? "kommer inte" : "";
}

function sortValue(rsvp: Rsvp, key: SortKey): string | number | boolean {
  switch (key) {
    case "first_name":
      return rsvp.first_name;
    case "last_name":
      return rsvp.last_name;
    case "email":
      return rsvp.email;
    case "friday":
      return rsvp.friday;
    case "saturday":
      return rsvp.saturday;
    case "cannot_attend":
      return rsvp.cannot_attend;
    case "food_preferences":
      return rsvp.food_preferences ?? "";
    case "song":
      return formatSong(rsvp);
    case "notes":
      return rsvp.notes ?? "";
    case "created_at":
      return new Date(rsvp.created_at).getTime();
  }
}

function compareRsvps(a: Rsvp, b: Rsvp, key: SortKey, dir: SortDir): number {
  const av = sortValue(a, key);
  const bv = sortValue(b, key);
  let result = 0;

  if (typeof av === "boolean" && typeof bv === "boolean") {
    result = Number(av) - Number(bv);
  } else if (typeof av === "number" && typeof bv === "number") {
    result = av - bv;
  } else {
    result = String(av).localeCompare(String(bv), "sv", {
      sensitivity: "base",
      numeric: true,
    });
  }

  return dir === "asc" ? result : -result;
}

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function buildCsv(rsvps: Rsvp[]): string {
  const headers = [
    "Förnamn",
    "Efternamn",
    "E-post",
    "Fredag",
    "Lördag",
    "Kan inte",
    "Matpreferenser",
    "Önskelåt",
    "Övrigt",
    "Inskickad",
  ];

  const rows = rsvps.map((rsvp) =>
    [
      rsvp.first_name,
      rsvp.last_name,
      rsvp.email,
      yesNo(rsvp.friday),
      yesNo(rsvp.saturday),
      cannotAttendLabel(rsvp.cannot_attend),
      rsvp.food_preferences ?? "",
      formatSong(rsvp),
      rsvp.notes ?? "",
      formatDate(rsvp.created_at),
    ].map(escapeCsvCell),
  );

  return [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");
}

function downloadCsv(rsvps: Rsvp[]) {
  const csv = buildCsv(rsvps);
  // UTF-8 BOM so Excel opens Swedish characters correctly
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `osa-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function RsvpTable({ rsvps }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  if (rsvps.length === 0) {
    return <p className="mt-8 text-muted">Inga OSA ännu.</p>;
  }

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir(key === "created_at" ? "desc" : "asc");
  }

  const sorted = [...rsvps].sort((a, b) =>
    compareRsvps(a, b, sortKey, sortDir),
  );

  return (
    <div className="mt-8 flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-muted">{rsvps.length} OSA</p>
        <button
          type="button"
          onClick={() => downloadCsv(sorted)}
          className="bg-heading px-4 py-2 text-background transition-opacity hover:opacity-90 hover:cursor-pointer rounded-md"
        >
          Exportera CSV
        </button>
      </div>

      <div className="admin-table-scroll min-w-0">
        <table className="w-full min-w-3xl border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-heading">
              {COLUMNS.map((col) => {
                const active = sortKey === col.key;
                return (
                  <th key={col.key} className="px-2 py-2 font-normal">
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:cursor-pointer"
                      aria-sort={
                        active
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      {col.label}
                      <span
                        className={active ? "text-heading" : "text-border"}
                        aria-hidden
                      >
                        {active ? (sortDir === "asc" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((rsvp) => (
              <tr key={rsvp.id} className="border-b border-border align-top">
                <td className="px-2 py-2">{rsvp.first_name}</td>
                <td className="px-2 py-2">{rsvp.last_name}</td>
                <td className="px-2 py-2">{rsvp.email}</td>
                <td className="px-2 py-2">{yesNo(rsvp.friday)}</td>
                <td className="px-2 py-2">{yesNo(rsvp.saturday)}</td>
                <td className="px-2 py-2">
                  {cannotAttendLabel(rsvp.cannot_attend)}
                </td>
                <td className="px-2 py-2 whitespace-pre-wrap">
                  {rsvp.food_preferences ?? ""}
                </td>
                <td className="px-2 py-2">{formatSong(rsvp)}</td>
                <td className="px-2 py-2 whitespace-pre-wrap">
                  {rsvp.notes ?? ""}
                </td>
                <td className="px-2 py-2 whitespace-nowrap">
                  {formatDate(rsvp.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
