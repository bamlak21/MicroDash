import { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { Trash2 } from "lucide-react";

const Container = styled.div<{ theme: ThemeType }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: ${({ theme }) => theme.text};
`;

const Title = styled.h3`
  margin: 0 0 16px 0;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  flex: 1;
  overflow-y: auto;
`;

const LinkItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const Link = styled.a<{ theme: ThemeType }>`
  color: ${({ theme }) => theme.primary};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const Button = styled.button<{ theme: ThemeType }>`
  margin-left: 8px;
  padding: 4px 8px;
  background: ${({ theme }) => theme.danger || '#dc2626'};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

const AddLink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
`;

const Input = styled.input<{ theme: ThemeType }>`
  width: 100%;
  padding: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
`;

const AddButton = styled.button<{ theme: ThemeType }>`
  width: 100%;
  padding: 10px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

interface LinkData {
  id: string;
  url: string;
  title: string;
}

interface Props {
  data: LinkData[];
  onDataChange?: (data: LinkData[]) => void;
}

export const LinksWidget = ({ data, onDataChange }: Props) => {
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");

  const addLink = () => {
    if (!newUrl.trim() || !newTitle.trim() || !onDataChange) return;
    let url = newUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    const link: LinkData = {
      id: Date.now().toString(),
      url,
      title: newTitle.trim(),
    };
    onDataChange([...data, link]);
    setNewUrl("");
    setNewTitle("");
  };

  const deleteLink = (id: string) => {
    if (!onDataChange) return;
    const updated = data.filter((l) => l.id !== id);
    onDataChange(updated);
  };

  return (
    <Container>
      <Title>Links</Title>
      <LinkList>
        {data.map((link) => (
          <LinkItem key={link.id}>
            <Link href={link.url} target="_blank" rel="noopener noreferrer">
              {link.title}
            </Link>
            {onDataChange && <Button onClick={() => deleteLink(link.id)}><Trash2 size={14} /></Button>}
          </LinkItem>
        ))}
      </LinkList>
      <AddLink>
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Link title"
          disabled={!onDataChange}
        />
        <Input
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="URL"
          onKeyPress={(e) => e.key === "Enter" && addLink()}
          disabled={!onDataChange}
        />
        {onDataChange && <AddButton onClick={addLink}>Add</AddButton>}
      </AddLink>
    </Container>
  );
};