"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58Z"
      />
    </svg>
  );
}

export function GoogleButton({ loading, disabled, onClick, label }: { loading: boolean; disabled: boolean; onClick: () => void; label: string }) {
  return (
    <Button fullWidth type="button" variant="outlined" color="inherit" startIcon={<GoogleIcon />} disabled={loading || disabled} onClick={onClick} aria-label={label} sx={{ py: 1.25, borderColor: "divider" }}>
      {loading ? "Redirecionando..." : label}
    </Button>
  );
}

export default function AuthShell({ title, description, error, info, children, alternate, google }: {
  title: string; description: string; error: string | null; info?: string | null; children: ReactNode; alternate: ReactNode; google: ReactNode;
}) {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-neutral-950 px-4 py-8">
      <Stack spacing={3} className="w-full max-w-sm">
        <div className="flex justify-center">
          <Link href="/" className="brand" aria-label="ChainLinks — início">
            <Image src="/logo-mark.png" alt="" width={44} height={44} className="brand-mark" />
            <span>ChainLinks</span>
          </Link>
        </div>
        <Stack spacing={1} sx={{ textAlign: "center" }}>
          <Typography component="h1" variant="h5" fontWeight={800} color="text.primary">{title}</Typography>
          <Typography variant="body2" color="text.secondary">{description}</Typography>
        </Stack>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}
            {info && <Alert severity="success">{info}</Alert>}
            {children}
            <Divider>ou</Divider>
            {google}
          </Stack>
        </Paper>
        <Typography sx={{ textAlign: "center" }} variant="body2" color="text.secondary">{alternate}</Typography>
      </Stack>
    </div>
  );
}
