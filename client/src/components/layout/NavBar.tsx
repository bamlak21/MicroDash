import React, { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { Sun, Moon, Palette, LogOut } from "lucide-react";

const Container = styled.div<{ theme: ThemeType }>`
  width: 100%;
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

const Button = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-left: 8px;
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
      Micro Dashboard
      <div>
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
