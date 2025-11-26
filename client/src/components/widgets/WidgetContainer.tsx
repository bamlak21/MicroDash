import { Rnd } from "react-rnd";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";

const Card = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  height: 100%;
`;

type Props = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  onDragStop?: (id: string, x: number, y: number) => void;
  onResizeStop?: (id: string, width: number, height: number) => void;
  children: React.ReactNode;
};

export const WidgetContainer = ({
  id,
  x,
  y,
  width,
  height,
  onDragStop,
  onResizeStop,
  children,
}: Props) => {
  const isDraggable = !!onDragStop;
  const isResizable = !!onResizeStop;

  return (
    <Rnd
      size={{ width, height }}
      position={{ x, y }}
      onDragStop={(e, d) => onDragStop?.(id, d.x, d.y)}
      onResizeStop={(e, direction, ref, delta, position) => {
        onResizeStop?.(id, ref.offsetWidth, ref.offsetHeight);
        onDragStop?.(id, position.x, position.y); // update position after resize
      }}
      bounds="parent"
      disableDragging={!isDraggable}
      enableResizing={isResizable ? {} : false}
    >
      <Card>{children}</Card>
    </Rnd>
  );
};
