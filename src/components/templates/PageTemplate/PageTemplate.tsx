import type { ReactNode } from "react";
import { Container } from "@sakurakit/ui/next";

type PageTemplateProps = {
  children: ReactNode;
};

const PageTemplate = ({ children }: PageTemplateProps) => <Container className="py-10">{children}</Container>;

export default PageTemplate;
