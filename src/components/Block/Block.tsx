import { type ReactNode } from "react";

import SectionTitle from "../SectionTitle/SectionTitle";

interface IBlock {
  title: string;
  vertical?: boolean;
  children: ReactNode;
}

const Block = ({ title, vertical, children }: IBlock) => {
  return (
    <section className="block">
      <SectionTitle size="medium">{title}</SectionTitle>
      <div
        className="block-content"
        style={{ flexDirection: vertical ? "column" : "row" }}
      >
        {children}
      </div>
    </section>
  );
};

export default Block;
