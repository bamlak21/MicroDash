import styled from "styled-components";
import { WidgetContainer } from "../components/widgets/WidgetContainer";
import { TodoWidget } from "../components/widgets/TodoWidget";
import { NotesWidget } from "../components/widgets/NotesWidget";
import { LinksWidget } from "../components/widgets/LinksWidget";
import { AnalyticsWidget } from "../components/widgets/AnalyticsWidget";
import { useWidgets } from "../hooks/useWidgets";
import { useParams } from "react-router-dom";
import { useState } from "react";
import type { Widget, WidgetType } from "../types/widgets";
import { AddWidgetModal } from "../components/modal/AddwidgetModal";
import { updateWidget, createWidget } from "../api/Widgets";

const Canvas = styled.div`
  position: relative;
  width: 100%;
  height: calc(100vh - 60px);
`;

type Props = {
  isViewer?: boolean;
};

export const DashboardPage = ({ isViewer = false }: Props) => {
  const { id } = useParams();
  const { widgets, setWidgets } = useWidgets(id!);

  const [showModal, setShowModal] = useState(false);

  const handleDragStop = async (id: string, x: number, y: number) => {
    const updatedWidget = widgets.find((w) => w.id === id);
    if (!updatedWidget) return;
    const newWidget = { ...updatedWidget, position: { x, y } };
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? newWidget : w))
    );
    try {
      await updateWidget(id!, id, newWidget);
    } catch (error) {
      console.error("Failed to update widget position:", error);
    }
  };

  const handleResizeStop = async (id: string, width: number, height: number) => {
    const updatedWidget = widgets.find((w) => w.id === id);
    if (!updatedWidget) return;
    const newWidget = { ...updatedWidget, size: { width, height } };
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? newWidget : w))
    );
    try {
      await updateWidget(id!, id, newWidget);
    } catch (error) {
      console.error("Failed to update widget size:", error);
    }
  };

  const handleDataChange = async (widgetId: string, data: any) => {
    const updatedWidget = widgets.find((w) => w.id === widgetId);
    if (!updatedWidget) return;
    const newWidget = { ...updatedWidget, data };
    setWidgets((prev) =>
      prev.map((w) => (w.id === widgetId ? newWidget : w))
    );
    try {
      await updateWidget(id!, widgetId, newWidget);
    } catch (error) {
      console.error("Failed to update widget data:", error);
    }
  };

  const handleAddWidget = async (type: WidgetType) => {
    const newWidget = {
      type,
      position: { x: 50, y: 50 },
      size: { width: 300, height: 200 },
      data: {},
    };

    try {
      const createdWidget = await createWidget(id!, newWidget);
      setWidgets([...widgets, createdWidget]);
    } catch (error) {
      console.error("Failed to create widget:", error);
    }
    setShowModal(false);
  };

  return (
    <>
      {!isViewer && (
        <button
          onClick={() => setShowModal(true)}
          style={{
            position: "fixed",
            bottom: 30,
            right: 30,
            padding: "12px 20px",
            background: "#4f46e5",
            color: "white",
            borderRadius: "10px",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          + Add Widget
        </button>
      )}
      {!isViewer && (
        <AddWidgetModal
          open={showModal}
          onClose={() => setShowModal(false)}
          onAdd={handleAddWidget}
        />
      )}
      <Canvas>
        {widgets.map((w) => (
          <WidgetContainer
            key={w.id}
            id={w.id || ""}
            x={w.position.x}
            y={w.position.y}
            width={w.size.width}
            height={w.size.height}
            onDragStop={isViewer ? undefined : handleDragStop}
            onResizeStop={isViewer ? undefined : handleResizeStop}
          >
            {w.type === "todo" && (
              <TodoWidget
                data={w.data || []}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id!, data)}
              />
            )}
            {w.type === "notes" && (
              <NotesWidget
                data={w.data || ""}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id!, data)}
              />
            )}
            {w.type === "links" && (
              <LinksWidget
                data={w.data || []}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id!, data)}
              />
            )}
            {w.type === "analytics" && (
              <AnalyticsWidget data={w.data || {}} />
            )}
          </WidgetContainer>
        ))}
      </Canvas>
    </>
  );
};
