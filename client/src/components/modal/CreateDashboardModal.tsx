import React, { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import ReactDOM from "react-dom";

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
  color: white;
  padding: 24px;
  width: 360px;
  border-radius: 12px;
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin-bottom: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 8px 16px;
  margin-right: 8px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}

export const CreateDashboardModal = ({ open, onClose, onCreate }: Props) => {
  const [name, setName] = React.useState("");

  const handleCreate = () => {
    if (name.trim()) {
      onCreate(name);
      setName("");
      onClose();
    }
  };

  if (!open) return null;

  return ReactDOM.createPortal(
    <Backdrop onClick={onClose}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <h3>Create Dashboard</h3>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Dashboard name"
          onKeyPress={(e) => e.key === "Enter" && handleCreate()}
        />
        <Button onClick={handleCreate}>Create</Button>
        <Button onClick={onClose}>Cancel</Button>
      </ModalCard>
    </Backdrop>,
    document.getElementById("modal-root")!
  );
};