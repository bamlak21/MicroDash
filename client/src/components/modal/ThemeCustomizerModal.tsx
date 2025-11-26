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
  width: 400px;
  border-radius: 12px;
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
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
  currentTheme: ThemeType;
  onApplyTheme: (theme: ThemeType) => void;
}

export const ThemeCustomizerModal = ({ open, onClose, currentTheme, onApplyTheme }: Props) => {
  const [background, setBackground] = useState(currentTheme.background);
  const [card, setCard] = useState(currentTheme.card);
  const [text, setText] = useState(currentTheme.text);
  const [border, setBorder] = useState(currentTheme.border);

  const handleApply = () => {
    onApplyTheme({ background, card, text, border });
    onClose();
  };

  if (!open) return null;

  return ReactDOM.createPortal(
    <Backdrop onClick={onClose}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <h3>Customize Theme</h3>
        <Label>Background Color</Label>
        <Input
          type="color"
          value={background}
          onChange={(e) => setBackground(e.target.value)}
        />
        <Label>Card Color</Label>
        <Input
          type="color"
          value={card}
          onChange={(e) => setCard(e.target.value)}
        />
        <Label>Text Color</Label>
        <Input
          type="color"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Label>Border Color</Label>
        <Input
          type="color"
          value={border}
          onChange={(e) => setBorder(e.target.value)}
        />
        <Button onClick={handleApply}>Apply</Button>
        <Button onClick={onClose}>Cancel</Button>
      </ModalCard>
    </Backdrop>,
    document.getElementById("modal-root")!
  );
};