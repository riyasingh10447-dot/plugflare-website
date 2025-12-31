// components/FormComponent.tsx
import React from 'react';

interface FormComponentProps {
  children: React.ReactNode;
}

const FormComponent: React.FC<FormComponentProps> = ({ children }) => {
  return <div>{children}</div>;
};

export default FormComponent;
