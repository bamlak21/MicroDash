import { useState, useEffect } from "react";
import type { Widget } from "../types/widgets";
import { fetchWidgets } from "../api/Widgets";

export const useWidgets = (id: string) => {
  const [widgets, setWidgets] = useState<Widget[]>([]);

  useEffect(() => {
    const loadWidgets = async () => {
      const data = await fetchWidgets(id);
      setWidgets(data);
    };
    loadWidgets();
  }, [id]);

  return { widgets, setWidgets };
};
