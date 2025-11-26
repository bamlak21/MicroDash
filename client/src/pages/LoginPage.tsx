import React, { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../styles/themes";
import { login, register } from "../api/Auth";

const Page = styled.div<{ theme: ThemeType }>`
  width: 100vw;
  height: 100vh;
  background: ${({ theme }) => theme.background};
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Card = styled.div<{ theme: ThemeType }>`
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  padding: 40px;
  width: 400px;
  border-radius: 12px;
  box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
  border: 1px solid ${({ theme }) => theme.border};
  text-align: center;
`;

const Title = styled.h1<{ theme: ThemeType }>`
  color: ${({ theme }) => theme.primary};
  margin-bottom: 24px;
`;

const Input = styled.input<{ theme: ThemeType }>`
  width: 100%;
  padding: 12px;
  margin-bottom: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  font-size: 16px;

  &::placeholder {
    color: ${({ theme }) => theme.text}80;
  }
`;

const Button = styled.button<{ theme: ThemeType }>`
  width: 100%;
  padding: 12px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  margin-bottom: 16px;

  &:hover {
    opacity: 0.9;
  }
`;

const Toggle = styled.button<{ theme: ThemeType }>`
  background: none;
  border: none;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    opacity: 0.8;
  }
`;

interface Props {
  onLogin: (token: string) => void;
}

export const LoginPage = ({ onLogin }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async () => {
    try {
      const res = isSignup
        ? await register(name, email, password)
        : await login(email, password);
      localStorage.setItem("token", res.token);
      onLogin(res.token);
    } catch (error) {
      alert(`${isSignup ? "Registration" : "Login"} failed`);
    }
  };

  return (
    <Page>
      <Card>
        <Title>MicroDash</Title>
        {isSignup && (
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
          />
        )}
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
        />
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
        />
        <Button onClick={handleSubmit}>
          {isSignup ? "Sign Up" : "Login"}
        </Button>
        <Toggle onClick={() => {
          setIsSignup(!isSignup);
          setName("");
          setEmail("");
          setPassword("");
        }}>
          {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
        </Toggle>
      </Card>
    </Page>
  );
};