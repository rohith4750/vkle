import React from 'react';
import { Alert, Typography } from 'antd';
import { getErrorMessage } from '../../api/utils/errorHandler';

const { Text } = Typography;

interface ErrorDisplayProps {
  error: any;
  title?: string;
  showIcon?: boolean;
  closable?: boolean;
  onClose?: () => void;
  style?: React.CSSProperties;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  error,
  title = "Error",
  showIcon = true,
  closable = false,
  onClose,
  style
}) => {
  if (!error) return null;

  const errorMessage = getErrorMessage(error);
  
  return (
    <Alert
      message={title}
      description={errorMessage}
      type="error"
      showIcon={showIcon}
      closable={closable}
      onClose={onClose}
      style={{ marginBottom: 16, ...style }}
    />
  );
};

export default ErrorDisplay;
