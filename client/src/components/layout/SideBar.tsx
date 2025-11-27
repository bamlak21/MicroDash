import { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { useDashboard } from "../../hooks/useDashboards";
import { useNavigate } from "react-router-dom";
import { CreateDashboardModal } from "../modal/CreateDashboardModal";
import { deleteDashboard } from "../../api/Dashboards";
import { Trash2, Share, Folder } from "lucide-react";

const Container = styled.div<{ theme: ThemeType }>`
  width: 250px;
  background: ${({ theme }) => theme.card};
  border-right: 1px solid ${({ theme }) => theme.border};
  height: calc(100vh - 60px);
  padding: 20px;
  position: fixed;
  top: 60px;
  overflow-y: auto;

  h2 {
    color: ${({ theme }) => theme.primary};
    font-size: 1.5rem;
    margin-bottom: 20px;
  }
`;

const Items = styled.div`
  margin-top: 10px;
`;

const Item = styled.div<{ theme: ThemeType }>`
  margin-top: 10px;
  cursor: pointer;
  padding: 10px;
  border-radius: 8px;
  color: ${({ theme }) => theme.text};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: ${({ theme }) => theme.primary}20;
    color: ${({ theme }) => theme.primary};
  }
`;

const NameContainer = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ButtonsContainer = styled.div`
  display: flex;
  gap: 4px;
`;

const DeleteButton = styled.button<{ theme: ThemeType }>`
  padding: 6px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.danger};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.danger};
    color: white;
  }
`;

const ShareButton = styled.button<{ theme: ThemeType }>`
  padding: 6px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.success || "#10b981"};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.success || "#10b981"};
    color: white;
  }
`;

const CreateButton = styled.button<{ theme: ThemeType }>`
  margin-top: 16px;
  padding: 10px 16px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  width: 100%;

  &:hover {
    opacity: 0.9;
  }
`;

export const Sidebar = () => {
  const navigate = useNavigate();
  const { dashboards, createNewDashboard, updateDashboardSettings, loadDashboards } =
    useDashboard();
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

  const handleDelete = async (id: string) => {
    if (!id) return;
    if (confirm("Are you sure you want to delete this dashboard?")) {
      try {
        await deleteDashboard(id);
        await loadDashboards(); // Refresh the list
        alert("Dashboard deleted successfully");
      } catch (error) {
        console.error("Failed to delete dashboard:", error);
        alert("Failed to delete dashboard");
      }
    }
  };

  return (
    <Container>
      <Items>
        <h4 style={{ color: "#666", marginBottom: "10px" }}>Dashboards</h4>
        {dashboards.map((dashboard) => {
          return (
            <Item key={dashboard.id} onClick={() => navigate(`/dashboard/${dashboard.id}`)}>
              <NameContainer>
                <Folder size={16} style={{ marginRight: '8px', flexShrink: 0 }} />
                {dashboard.name}
              </NameContainer>
              <ButtonsContainer onClick={(e) => e.stopPropagation()}>
                <ShareButton onClick={() => handleShare(dashboard)}>
                  <Share size={12} />
                </ShareButton>
                 <DeleteButton onClick={() => dashboard.id && handleDelete(dashboard.id)}>
                   <Trash2 size={12} />
                 </DeleteButton>
              </ButtonsContainer>
            </Item>
          );
        })}
        <CreateButton onClick={() => setShowModal(true)}>
          Create Dashboard
        </CreateButton>
      </Items>
      <CreateDashboardModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onCreate={handleCreate}
      />
    </Container>
  );
};
