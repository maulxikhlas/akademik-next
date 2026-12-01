"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pesan, setPesan] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setPesan(data.message);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="login-box" style={{ width: "380px", maxWidth: "100%" }}>
      <div className="login-logo mb-3">
        <Link href="/" style={{ color: "var(--color-court-blue)", fontWeight: 700 }}>
          <i
            className="fas fa-graduation-cap mr-2"
            style={{ color: "var(--color-court-blue)" }}
          />
          AkademikNext
        </Link>
      </div>

      <div className="card card-outline card-primary">
        <div className="card-header text-center">
          <h3 className="card-title float-none font-weight-bold" style={{ color: "var(--color-court-blue)" }}>
            Login Pengguna
          </h3>
        </div>

        <div className="card-body">
          <p className="login-box-msg" style={{ color: "var(--color-ink-muted)" }}>
            Silakan login untuk masuk aplikasi
          </p>

          {pesan && (
            <div className="alert alert-danger" role="alert">
              <i className="fas fa-exclamation-circle mr-1" />
              {pesan}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="login-email" className="font-weight-bold">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                className="form-control"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="font-weight-bold">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="form-control"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-accent btn-block mt-3">
              <i className="fas fa-sign-in-alt mr-1" /> Masuk ke Sistem
            </button>
          </form>

          <hr />

          <p className="text-center mb-1">
            Belum memiliki akun?{" "}
            <Link
              href="/register"
              style={{ color: "var(--color-court-blue)", fontWeight: 600 }}
            >
              Registrasi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
