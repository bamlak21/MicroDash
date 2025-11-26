import React, { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import ReactDOM from "react-dom";
import { login } from "../../api/Auth";

const Backdrop = styled.div<{ theme: ThemeType }>`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.background};
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalCard = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  padding: 40px;
  width: 400px;
  border-radius: 12px;
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
  border: 1px solid ${({ theme }) => theme.border};
`;

const Input = styled.input<{ theme: ThemeType }>`
  width: 100%;
  padding: 8px;
  margin-bottom: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
`;

const Button = styled.button<{ theme: ThemeType }>`
  padding: 8px 16px;
  margin-right: 8px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

interface Props {
  open: boolean;
  onClose: () => void;
  onLogin: (token: string) => void;
}

export const LoginModal = ({ open, onClose, onLogin }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async () => {
    try {
      const res = await login(email, password);
      localStorage.setItem("token", res.token);
      onLogin(res.token);
      onClose();
    } catch (error) {
      alert("Login failed");
    }
  };

  if (!open) return null;

  return ReactDOM.createPortal(
    <Backdrop onClick={onClose}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <h3 style={{ color: 'inherit', marginBottom: '16px' }}>{isSignup ? "Sign Up" : "Login"}</h3>
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <Button onClick={handleSubmit}>{isSignup ? "Sign Up" : "Login"}</Button>
        <Button onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Login" : "Sign Up"}
        </Button>
      </ModalCard>
    </Backdrop>,
    document.getElementById("modal-root")!
  );
};