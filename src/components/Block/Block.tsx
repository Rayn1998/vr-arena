import { type ReactNode } from "react";

import SectionTitle from "../SectionTitle/SectionTitle";

const Block = ({ title, children }: { title: string; children: ReactNode }) => {
  return (
    <section className="block">
      <SectionTitle size="medium">{title}</SectionTitle>
      <div className="block-content">{children}</div>
    </section>
  );
};

export default Block;
