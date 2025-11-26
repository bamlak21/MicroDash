import React, { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { Sun, Moon, Palette, LogOut } from "lucide-react";

const Container = styled.div<{ theme: ThemeType }>`
  width: 100%;
  height: 60px;
  background: ${({ theme }) => theme.card};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
`;

const Title = styled.h2<{ theme: ThemeType }>`
  color: ${({ theme }) => theme.primary};
  font-size: 1.5rem;
  margin: 0;
`;

const Button = styled.button<{ theme: ThemeType }>`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-left: 8px;
  background: ${({ theme }) => theme.primary};
  color: white;

  &:hover {
    opacity: 0.8;
  }
`;

type Prop = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onCustomizeTheme: () => void;
  onLogout: () => void;
};

export const Navbar = ({ darkMode, setDarkMode, onCustomizeTheme, onLogout }: Prop) => {
  return (
    <Container>
      <Title>Micro Dashboard</Title>
       <div style={{ display: 'flex' }}>
         <Button onClick={onCustomizeTheme}>
           <Palette />
         </Button>
         <Button onClick={() => setDarkMode((prev) => !prev)}>
           {darkMode ? <Moon /> : <Sun />}
         </Button>
         <Button onClick={onLogout}>
           <LogOut />
         </Button>
       </div>
    </Container>
  );
};
