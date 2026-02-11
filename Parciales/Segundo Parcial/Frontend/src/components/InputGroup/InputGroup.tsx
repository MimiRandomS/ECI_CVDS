import React from "react";

type Props = {
  text: string;
  children: React.ReactNode;
};

const InputGroup: React.FC<Props> = ({ text, children }) => {
  return (
    <div className="input-group mb-2">
      <span className="input-group-text">{text}</span>
      {children}
    </div>
  );
};

export default InputGroup;
