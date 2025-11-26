import { DashboardPage } from "./dashboard/DashboardPage";
import { ThemeProvider } from "styled-components";
import { GlobalStyles } from "./styles/globalStyles";
import { lightTheme, darkTheme, type ThemeType } from "./styles/themes";
import { useState, useEffect } from "react";
import { Layout } from "./components/layout/Layout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeCustomizerModal } from "./components/modal/ThemeCustomizerModal";
import { LoginModal } from "./components/modal/LoginModal";

function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(lightTheme);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      setShowLoginModal(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setCurrentTheme((prev) => (prev === lightTheme ? darkTheme : lightTheme));
  };

  const applyCustomTheme = (theme: ThemeType) => {
    setCurrentTheme(theme);
  };

  const handleLogin = (token: string) => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setShowLoginModal(true);
  };

  if (!isAuthenticated) {
    return (
      <LoginModal
        open={showLoginModal}
        onClose={() => {}}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyles theme={currentTheme} />

      <BrowserRouter>
        <Layout
          darkMode={currentTheme === darkTheme}
          setDarkMode={toggleDarkMode}
          onCustomizeTheme={() => setShowThemeModal(true)}
          onLogout={handleLogout}
        >
          <Routes>
            <Route path="/dashboard/:id" element={<DashboardPage />} />
            <Route path="/public/:id" element={<DashboardPage isViewer />} />
          </Routes>
        </Layout>
      </BrowserRouter>
      <ThemeCustomizerModal
        open={showThemeModal}
        onClose={() => setShowThemeModal(false)}
        currentTheme={currentTheme}
        onApplyTheme={applyCustomTheme}
      />
    </ThemeProvider>
  );
}

export default App;
