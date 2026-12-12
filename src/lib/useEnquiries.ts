"use client";

import { useCallback, useEffect, useState } from "react";
import { sampleEnquiries, type Enquiry, type EnquiryStatus } from "@/content/enquiries";

const STORAGE_KEY = "sunrise-mango:enquiries:v1";

function read(): Enquiry[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Enquiry[]) : null;
  } catch {
    return null;
  }
}

function write(list: Enquiry[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable (private mode) — keep working in memory */
  }
}

/**
 * Demo enquiry store. Starts from the sample rows (so server and client
 * render the same markup), then loads any saved state from localStorage.
 */
export function useEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(sampleEnquiries);

  useEffect(() => {
    const saved = read();
    if (saved) setEnquiries(saved);
  }, []);

  const update = useCallback((fn: (list: Enquiry[]) => Enquiry[]) => {
    setEnquiries((prev) => {
      const next = fn(prev);
      write(next);
      return next;
    });
  }, []);

  const add = useCallback(
    (enquiry: Omit<Enquiry, "id" | "status" | "source">) => {
      const id = `web-${Date.now().toString(36)}`;
      update((list) => [{ ...enquiry, id, status: "New", source: "Website Enquiry" }, ...list]);
      return id;
    },
    [update],
  );

  const setStatus = useCallback(
    (id: string, status: EnquiryStatus) => update((list) => list.map((e) => (e.id === id ? { ...e, status } : e))),
    [update],
  );

  const reset = useCallback(() => update(() => sampleEnquiries), [update]);

  return { enquiries, add, setStatus, reset };
}
