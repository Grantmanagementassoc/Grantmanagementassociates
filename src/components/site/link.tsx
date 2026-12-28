import NextLink from "next/link";
import type { ComponentProps } from "react";

/** Internal link that loads a page only when it is clicked, not when the link appears on screen. */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
