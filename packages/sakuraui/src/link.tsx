"use client";

import { type AnchorHTMLAttributes, type ComponentType, createContext, createElement, type ElementType, type ReactNode, useContext } from "react";
import DefaultLink from "./default-link";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const LinkContext = createContext<ElementType>(DefaultLink);

export const Link = (props: LinkProps) => createElement(useContext(LinkContext), props);

type UIProviderProps = {
  /** A component that accepts `href` and the normal `a` attributes. */
  link: ComponentType<LinkProps>;
  children: ReactNode;
};

/**
 * Makes every SakuraUI link use your router's link. Not needed with plain `next/link`.
 * @example
 * <UIProvider link={RouterLink}>
 *   <App />
 * </UIProvider>
 */
export const UIProvider = ({ link, children }: UIProviderProps) => <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
