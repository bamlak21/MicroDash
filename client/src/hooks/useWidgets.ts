import { useState, useEffect } from "react";
import type { Widget } from "../types/widgets";
import { fetchWidgets } from "../api/Widgets";

export const useWidgets = (id: string) => {
  const [widgets, setWidgets] = useState<Widget[]>([]);

  useEffect(() => {
    const loadWidgets = async () => {
      try {
        const data = await fetchWidgets(id);
        setWidgets(data);
      } catch (error) {
        console.error("Failed to load widgets:", error);
        setWidgets([]);
      }
    };
    loadWidgets();
  }, [id]);

  return { widgets, setWidgets };
};
