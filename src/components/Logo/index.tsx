import { Flex } from 'antd';
import './index.less';

interface Props {
  collapsed?: boolean;
}

const Logo: React.FC<Props> = ({ collapsed = false }) => {
  let text = 'Diablo II Toolkit';
  let fontSize: number | undefined;

  if (collapsed) {
    text = 'D2TK';
    fontSize = 20;
  }

  return (
    <Flex
      className="d2tk-logo"
      justify="center"
      align="center"
      style={{ fontSize }}
    >
      {text}
    </Flex>
  );
};

export default Logo;
