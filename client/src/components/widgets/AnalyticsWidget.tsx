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

const Stats = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Stat = styled.div`
  display: flex;
  justify-content: space-between;
`;

interface Props {
  data: { [key: string]: number };
}

export const AnalyticsWidget = ({ data }: Props) => {
  return (
    <Container>
      <Title>Analytics</Title>
      <Stats>
        {Object.entries(data).map(([key, value]) => (
          <Stat key={key}>
            <span>{key}:</span>
            <span>{value}</span>
          </Stat>
        ))}
      </Stats>
    </Container>
  );
};