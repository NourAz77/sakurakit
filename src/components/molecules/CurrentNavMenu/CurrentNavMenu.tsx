"use client";

import type { ComponentProps } from "react";
import { NavMenu } from "@sakurakit/ui/next";
import { usePathname } from "@/i18n/navigation";

const CurrentNavMenu = (props: Omit<ComponentProps<typeof NavMenu>, "pathname">) => {
  const pathname = usePathname();
  return <NavMenu {...props} pathname={pathname} />;
};

export default CurrentNavMenu;
