import { type ReactNode } from "react";
import styled from "styled-components";
import { Sidebar } from "./SideBar";
import { Navbar } from "./NavBar";

const Content = styled.div`
  margin-left: 250px; /* sidebar width */
  padding: 20px;
  border-radius: 12px;
  position: relative;
`;

type Props = {
  children: ReactNode;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onCustomizeTheme: () => void;
  onLogout: () => void;
};

export const Layout = ({ darkMode, setDarkMode, onCustomizeTheme, onLogout, children }: Props) => {
  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onCustomizeTheme={onCustomizeTheme} onLogout={onLogout} />
      <Sidebar />
      <Content>{children}</Content>
    </>
  );
};
