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
import { updateWidget, createWidget, deleteWidget } from "../api/Widgets";
import type { ThemeType } from "../styles/themes";

const Canvas = styled.div`
  position: relative;
  width: 100%;
  height: calc(100vh - 60px);
`;

const AddButton = styled.button<{ theme: ThemeType }>`
  position: fixed;
  bottom: 30px;
  right: 30px;
  padding: 12px 20px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  z-index: 1000;
  font-weight: bold;

  &:hover {
    opacity: 0.9;
  }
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
    if (!id) return;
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
    let defaultData: any = {};
    if (type === "todo" || type === "links") {
      defaultData = [];
    } else if (type === "notes") {
      defaultData = "";
    } else if (type === "analytics") {
      defaultData = { views: 0, clicks: 0, users: 0 };
    }
    const newWidget = {
      type,
      position: { x: 50, y: 50 },
      size: { width: 300, height: 200 },
      data: defaultData,
    };

    try {
      const createdWidget = await createWidget(id!, newWidget);
      setWidgets([...widgets, createdWidget]);
    } catch (error) {
      console.error("Failed to create widget:", error);
    }
    setShowModal(false);
  };

  const handleDeleteWidget = async (widgetId: string) => {
    setWidgets(prev => prev.filter(w => w.id !== widgetId));
    try {
      await deleteWidget(id!, widgetId);
    } catch (error) {
      console.error("Failed to delete widget:", error);
    }
  };

  return (
    <>
      {!isViewer && (
        <AddButton onClick={() => setShowModal(true)}>
          + Add Widget
        </AddButton>
      )}
      {!isViewer && (
        <AddWidgetModal
          open={showModal}
          onClose={() => setShowModal(false)}
          onAdd={handleAddWidget}
        />
      )}
      <Canvas>
        {widgets.filter(w => w.id).map((w) => (
          <WidgetContainer
            key={w.id}
            id={w.id}
            x={w.position.x}
            y={w.position.y}
            width={w.size.width}
            height={w.size.height}
            onDragStop={isViewer ? undefined : handleDragStop}
            onResizeStop={isViewer ? undefined : handleResizeStop}
            onDelete={isViewer ? undefined : handleDeleteWidget}
          >
            {w.type === "todo" && (
              <TodoWidget
                data={Array.isArray(w.data) ? w.data : []}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id, data)}
              />
            )}
            {w.type === "notes" && (
              <NotesWidget
                data={typeof w.data === 'string' ? w.data : ""}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id, data)}
              />
            )}
            {w.type === "links" && (
              <LinksWidget
                data={Array.isArray(w.data) ? w.data : []}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id, data)}
              />
            )}
            {w.type === "analytics" && (
              <AnalyticsWidget
                data={typeof w.data === 'object' && w.data !== null ? w.data : {}}
                onDataChange={isViewer ? undefined : (data) => handleDataChange(w.id, data)}
              />
            )}
          </WidgetContainer>
        ))}
      </Canvas>
    </>
  );
};
