import React from "react";

type Props = {
    readonly children: React.ReactNode;
};

export function Container({ children }: Props) {
    return (<div className="container border custom-border p-4 d-flex flex-wrap gap-3 justify-content-center">
        {children}
    </div>
  );
}