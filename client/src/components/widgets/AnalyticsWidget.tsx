import styled from "styled-components";
import type { ThemeType } from "../../styles/themes";
import { Eye, MousePointer, Users } from "lucide-react";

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
  gap: 12px;
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconWrapper = styled.div<{ theme: ThemeType }>`
  color: ${({ theme }) => theme.primary};
`;

const Input = styled.input<{ theme: ThemeType }>`
  flex: 1;
  padding: 4px 8px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
`;

interface Props {
  data: { [key: string]: number };
  onDataChange?: (data: { [key: string]: number }) => void;
}

const iconMap: { [key: string]: React.ComponentType<any> } = {
  views: Eye,
  clicks: MousePointer,
  users: Users,
};

export const AnalyticsWidget = ({ data, onDataChange }: Props) => {
  const handleChange = (key: string, value: string) => {
    if (onDataChange) {
      onDataChange({ ...data, [key]: Number(value) || 0 });
    }
  };

  return (
    <Container>
      <Title>Analytics</Title>
      <Stats>
        {Object.entries(data).map(([key, value]) => {
          const Icon = iconMap[key.toLowerCase()];
          return (
            <Stat key={key}>
              {Icon && <IconWrapper><Icon size={16} /></IconWrapper>}
              <span>{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
              {onDataChange ? (
                <Input
                  type="number"
                  value={value}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              ) : (
                <span>{value}</span>
              )}
            </Stat>
          );
        })}
      </Stats>
    </Container>
  );
};