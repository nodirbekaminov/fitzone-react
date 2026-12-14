import styled from 'styled-components';

export interface DividerProps {
  width?: string;
  height?: string;
  bg?: string;
}

const DividerLine = styled.span<DividerProps>`
  display: block;
  flex: 0 0 auto;
  width: ${({ width = '1' }) => `${width}px`};
  height: ${({ height = '1' }) => `${height}px`};
  background-color: ${({ bg = '#d7b686' }) => bg};
`;

export default function Divider(props: DividerProps) {
  return <DividerLine aria-hidden="true" {...props} />;
}
