import React from "react";

type Props = {
  readonly title: string;
  readonly onClick: () => void;
};

const Button: React.FC<Props> = ({ title, onClick }) => {
  return (
    <button type="button" className="btn btn-outline-danger" onClick={onClick}>
      {title}
    </button>
  );
};

export default Button;
