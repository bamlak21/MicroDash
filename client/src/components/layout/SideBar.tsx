import { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { useDashboard } from "../../hooks/useDashboards";
import { useNavigate } from "react-router-dom";
import { CreateDashboardModal } from "../modal/CreateDashboardModal";

const Container = styled.div<{ theme: ThemeType }>`
  width: 250px;
  background: ${({ theme }) => theme.card};
  border-right: 1px solid ${({ theme }) => theme.border};
  height: 100vh;
  padding: 20px;
  position: fixed;

  h2 {
    color: #4ea8fc;
    font-size: 2rem;
  }
`;

const Items = styled.div`
  margin-top: 10px;
`;

const Item = styled.div`
  margin-top: 10px;
  /* margin-bottom: 16px; */
  cursor: pointer;
  padding: 5px;
  border-radius: 8px;

  &:hover {
    background-color: #57aafc;
    color: white;
  }
`;

const DashboardItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ShareButton = styled.button`
  padding: 4px 8px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
`;

const CreateButton = styled.button`
  margin-top: 16px;
  padding: 8px 12px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

export const Sidebar = () => {
  const navigate = useNavigate();
  const { dashboards, createNewDashboard, updateDashboardSettings } = useDashboard();
  const [showModal, setShowModal] = useState(false);

  const handleCreate = async (name: string) => {
    const created = await createNewDashboard(name);
    navigate(`/dashboard/${created.id}`);
  };

  const handleShare = async (dashboard: any) => {
    if (!dashboard.isPublic) {
      await updateDashboardSettings(dashboard.id, { isPublic: true });
    }
    const url = `${window.location.origin}/public/${dashboard.id}`;
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  return (
    <Container>
      <h2>MicroDash</h2>
      <Items>
        <h4>Dashboards</h4>
        {dashboards.map((dashboard) => {
          return (
            <DashboardItem key={dashboard.id}>
              <Item onClick={() => navigate(`/dashboard/${dashboard.id}`)}>
                {dashboard.name}
              </Item>
              <ShareButton onClick={() => handleShare(dashboard)}>Share</ShareButton>
            </DashboardItem>
          );
        })}
        <CreateButton onClick={() => setShowModal(true)}>Create Dashboard</CreateButton>
      </Items>
      <CreateDashboardModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onCreate={handleCreate}
      />
    </Container>
  );
};
