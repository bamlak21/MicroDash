import { Rnd } from "react-rnd";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { X } from "lucide-react";

const Card = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  height: 100%;
  position: relative;
`;

const DeleteButton = styled.button<{ theme: ThemeType }>`
  position: absolute;
  top: 8px;
  right: 8px;
  background: ${({ theme }) => theme.danger};
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;

  &:hover {
    opacity: 0.8;
  }
`;

type Props = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  onDragStop?: (id: string, x: number, y: number) => void;
  onResizeStop?: (id: string, width: number, height: number) => void;
  onDelete?: (id: string) => void;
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
  onDelete,
  children,
}: Props) => {
  const isDraggable = !!onDragStop;
  const isResizable = !!onResizeStop;

  return (
    <Rnd
      defaultSize={{ width, height }}
      position={{ x, y }}
      onDragStop={(_e, d) => onDragStop?.(id, d.x, d.y)}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        setTimeout(() => onResizeStop?.(id, ref.offsetWidth, ref.offsetHeight), 0);
        onDragStop?.(id, position.x, position.y); // update position after resize
      }}
      bounds="parent"
      disableDragging={!isDraggable}
      enableResizing={isResizable ? { bottom: true, bottomLeft: true, bottomRight: true, left: true, right: true, top: true, topLeft: true, topRight: true } : false}
      minWidth={200}
      minHeight={150}

    >
      <Card>
        {onDelete && (
          <DeleteButton onClick={() => onDelete(id)}>
            <X size={14} />
          </DeleteButton>
        )}
        {children}
      </Card>
    </Rnd>
  );
};
