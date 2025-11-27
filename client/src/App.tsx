import { DashboardPage } from "./dashboard/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { ThemeProvider } from "styled-components";
import { GlobalStyles } from "./styles/globalStyles";
import { lightTheme, darkTheme, type ThemeType } from "./styles/themes";
import { useState, useEffect } from "react";
import { Layout } from "./components/layout/Layout";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeCustomizerModal } from "./components/modal/ThemeCustomizerModal";

function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(lightTheme);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsAuthenticated(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setCurrentTheme((prev) => (prev === lightTheme ? darkTheme : lightTheme));
  };

  const applyCustomTheme = (theme: ThemeType) => {
    setCurrentTheme(theme);
  };

  const handleLogin = (_token: string) => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyles theme={currentTheme} />

      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/" replace />
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/dashboard/:id"
            element={
              isAuthenticated ? (
                <Layout
                  darkMode={currentTheme === darkTheme}
                  setDarkMode={toggleDarkMode}
                  onCustomizeTheme={() => setShowThemeModal(true)}
                  onLogout={handleLogout}
                >
                  <DashboardPage />
                </Layout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/public/:id"
            element={
              <Layout
                darkMode={currentTheme === darkTheme}
                setDarkMode={toggleDarkMode}
                onCustomizeTheme={() => setShowThemeModal(true)}
                onLogout={handleLogout}
              >
                <DashboardPage isViewer />
              </Layout>
            }
          />
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Layout
                  darkMode={currentTheme === darkTheme}
                  setDarkMode={toggleDarkMode}
                  onCustomizeTheme={() => setShowThemeModal(true)}
                  onLogout={handleLogout}
                >
                  <div style={{ padding: "20px", color: "white" }}>
                    Welcome to MicroDash! Select a dashboard from the sidebar or create a new one.
                  </div>
                </Layout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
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
