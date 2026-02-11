import React from "react";

type Props = {
  readonly title: string;
  readonly content: React.ReactNode;
};

const Card: React.FC<Props> = ({ title, content }) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <div className="card-text">{content}</div>
      </div>
    </div>
  );
};

export default Card;
