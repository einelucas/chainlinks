"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import AuthShell, { GoogleButton } from "@/components/auth/AuthShell";
import { createClient } from "@/utils/supabase/client";

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  oauth_callback_error: "Não foi possível continuar com o Google. Tente novamente.",
};

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  useEffect(() => {
    // Lê o ?error= que o NextAuth anexa ao redirecionar de volta pra cá
    // após uma falha no OAuth do Google — só existe no client (window),
    // por isso não dá pra derivar isso durante a renderização inicial.
    const params = new URLSearchParams(window.location.search);
    const code = params.get("error");
    if (code) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza com o parâmetro de URL, disponível só após o mount
      setError(OAUTH_ERROR_MESSAGES[code] ?? "Não foi possível fazer login. Tente novamente.");
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (signInError) {
      setError("Email ou senha incorretos");
      setLoading(false);
      return;
    }

    // Navegação completa (não router.push): garante que o servidor recebe
    // o cookie de sessão recém-criado já na primeira request pro /admin,
    // sem depender de cache/timing do client-side router.
    window.location.href = "/admin";
  }

  async function handleGoogleLogin() {
    if (isGoogleLoading) return;
    setError(null);
    setIsGoogleLoading(true);

    try {
      const supabase = createClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/admin`,
        },
      });

      if (oauthError) throw oauthError;
    } catch (err) {
      console.error("Erro ao entrar com Google:", err);
      setError("Não foi possível continuar com o Google. Tente novamente.");
      setIsGoogleLoading(false);
    }
  }

  return (
    <AuthShell title="Bem-vindo de volta" description="Entre para editar sua página" error={error}
      alternate={<>Não tem conta? <Link href="/register" className="text-emerald-400 hover:underline">Criar conta</Link></>}
      google={<GoogleButton loading={isGoogleLoading} disabled={loading} onClick={handleGoogleLogin} label="Continuar com Google" />}
    >
      <Stack component="form" onSubmit={handleSubmit} spacing={2}>
        <TextField label="Email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="voce@email.com" />
        <TextField label="Senha" type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Sua senha" />
        <Button fullWidth type="submit" variant="contained" disabled={loading || isGoogleLoading} sx={{ py: 1.25 }}>{loading ? "Entrando..." : "Entrar"}</Button>
      </Stack>
    </AuthShell>
  );
}
