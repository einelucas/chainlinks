"use client";

import Button from "@mui/material/Button";
import Link from "next/link";
import type { ReactNode } from "react";

export default function LandingButton({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <Button component={Link} href={href} className={className} variant="text" disableElevation>{children}</Button>;
}
