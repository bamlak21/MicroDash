import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";

import ReactDOM from "react-dom";
import type { WidgetType } from "../../types/widgets";

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalCard = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  padding: 24px;
  width: 360px;
  border-radius: 12px;
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
`;

const Option = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 14px;
  border-radius: 8px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: ${({ theme }) => theme.border}20;
  }
`;

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (type: WidgetType) => void;
}

export const AddWidgetModal = ({ open, onClose, onAdd }: Props) => {
  if (!open) return null;

  return ReactDOM.createPortal(
    <Backdrop onClick={onClose}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: 16, color: 'inherit' }}>Add Widget</h3>

        <Option onClick={() => onAdd("todo")}>📝 Todo List</Option>
        <Option onClick={() => onAdd("notes")}>🗒 Notes</Option>
        <Option onClick={() => onAdd("links")}>🔗 Links</Option>
        <Option onClick={() => onAdd("analytics")}>📊 Analytics</Option>
      </ModalCard>
    </Backdrop>,
    document.getElementById("modal-root")!
  );
};
