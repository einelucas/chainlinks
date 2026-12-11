"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AuthShell, { GoogleButton } from "@/components/auth/AuthShell";
import { createClient } from "@/utils/supabase/client";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      const availability = await fetch(
        `/api/username-available?u=${encodeURIComponent(form.username)}`
      ).then((res) => res.json());

      if (!availability.available) {
        setError(availability.error ?? "Este nome de usuário já está em uso");
        setLoading(false);
        return;
      }

      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: { name: form.name, username: form.username },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin`,
        },
      });

      if (signUpError) {
        setError(
          signUpError.message === "User already registered"
            ? "Este email já está cadastrado"
            : "Erro ao criar conta. Tente novamente."
        );
        setLoading(false);
        return;
      }

      if (!data.session) {
        // Projeto Supabase exige confirmação por e-mail antes de criar sessão
        setInfo("Enviamos um link de confirmação para o seu email. Confirme para continuar.");
        setLoading(false);
        return;
      }

      // Navegação completa (não router.push): garante que o servidor recebe
      // o cookie de sessão recém-criado já na primeira request pro /admin,
      // sem depender de cache/timing do client-side router.
      window.location.href = "/admin";
    } catch {
      setError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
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
      console.error("Erro ao criar conta com Google:", err);
      setError("Não foi possível continuar com o Google. Tente novamente.");
      setIsGoogleLoading(false);
    }
  }

  return (
    <AuthShell title="Crie sua página" description="Seu link personalizável, do seu jeito." error={error} info={info}
      alternate={<>Já tem conta? <Link href="/login" className="text-emerald-400 hover:underline">Entrar</Link></>}
      google={<GoogleButton loading={isGoogleLoading} disabled={loading} onClick={handleGoogleSignUp} label="Cadastrar com Google" />}
    >
      <Stack component="form" onSubmit={handleSubmit} spacing={2}>
        <TextField label="Nome" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" />
        <TextField label="Nome de usuário" required autoComplete="username" value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase().replace(/\s/g, "") })}
          placeholder="seu-usuario" helperText={`Sua página ficará em: /${form.username || "seu-usuario"}`}
          slotProps={{ input: { startAdornment: <InputAdornment position="start">/</InputAdornment> }, htmlInput: { autoCapitalize: "none", spellCheck: false } }} />
        <TextField label="Email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="voce@email.com" />
        <TextField label="Senha" type="password" required autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Mínimo 6 caracteres" slotProps={{ htmlInput: { minLength: 6 } }} />
        <Button fullWidth type="submit" variant="contained" disabled={loading || isGoogleLoading} sx={{ py: 1.25 }}>{loading ? "Criando..." : "Criar conta"}</Button>
      </Stack>
    </AuthShell>
  );
}
