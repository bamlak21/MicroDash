import { useState } from "react";
import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";

const Container = styled.div<{ theme: ThemeType }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: ${({ theme }) => theme.text};
`;

const Title = styled.h3`
  margin: 0 0 16px 0;
`;

const TextArea = styled.textarea<{ theme: ThemeType }>`
  flex: 1;
  padding: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  resize: none;
  font-family: inherit;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
`;

interface Props {
  data: string;
  onDataChange?: (data: string) => void;
}

export const NotesWidget = ({ data, onDataChange }: Props) => {
  return (
    <Container>
      <Title>Notes</Title>
      <TextArea
        value={data}
        onChange={(e) => onDataChange?.(e.target.value)}
        placeholder="Write your notes here..."
        readOnly={!onDataChange}
      />
    </Container>
  );
};