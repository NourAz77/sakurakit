import { createElement, type ImgHTMLAttributes } from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  priority?: boolean;
};

const Image = ({ priority = false, ...props }: ImageProps) => createElement("img", { loading: priority ? "eager" : "lazy", decoding: "async", ...props });

export default Image;
