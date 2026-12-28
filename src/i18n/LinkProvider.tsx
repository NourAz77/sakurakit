"use client";

import type { ReactNode } from "react";
import { UIProvider } from "sakuraui/next";
import { Link } from "./navigation";

const LinkProvider = ({ children }: { children: ReactNode }) => <UIProvider link={Link}>{children}</UIProvider>;

export default LinkProvider;
