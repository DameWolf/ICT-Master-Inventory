import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ict_service_requests_v1";

function getLocalRequests() {
  try {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistLocalRequests(requests) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch {
    // Ignore storage write failures.
  }
}

export default function useServiceRequests() {
  const [serviceRequests, setServiceRequests] = useState(() => getLocalRequests());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    const next = getLocalRequests();
    setServiceRequests(next);
    setError(null);
    setLoading(false);
    return next;
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const addServiceRequest = useCallback(async (request) => {
    const normalized = {
      ...request,
      id: request.id || `SR-${Date.now()}`,
      status: request.status || "Open",
      priority: request.priority || "Medium",
      createdAt: request.createdAt || new Date().toISOString(),
    };

    const next = [normalized, ...getLocalRequests()];
    setServiceRequests(next);
    persistLocalRequests(next);
    setError(null);
    return normalized;
  }, []);

  const updateServiceRequest = useCallback(async (id, updates) => {
    const current = serviceRequests.find((request) => request.id === id);
    if (!current) return null;

    const merged = { ...current, ...updates };

    const next = serviceRequests.map((request) => (request.id === id ? merged : request));
    setServiceRequests(next);
    persistLocalRequests(next);
    setError(null);
    return merged;
  }, [serviceRequests]);

  return {
    serviceRequests,
    loading,
    error,
    refetch,
    addServiceRequest,
    updateServiceRequest,
  };
}
