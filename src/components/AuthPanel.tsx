"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LogIn, UserPlus } from "lucide-react";
import { hasSupabaseConfig, supabase } from "@/lib/supabase";

type AuthPanelProps = {
  mode: "login" | "register";
};

export function AuthPanel({ mode }: AuthPanelProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!supabase) {
      setMessage("Configurarea Supabase lipseste. Completeaza .env.local pentru autentificare.");
      return;
    }

    setLoading(true);
    setMessage(null);

    if (isRegister) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      });

      if (error) {
        setMessage(error.message);
      } else if (data.user) {
        setMessage("Cont creat. Verifica emailul daca proiectul Supabase cere confirmare.");
        router.push("/dashboard");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage(error.message);
      } else {
        router.push("/dashboard");
      }
    }

    setLoading(false);
  };

  return (
    <section className="page">
      <div className="two-col">
        <div className="hero-copy">
          <p className="eyebrow">Acces contributori</p>
          <h1>{isRegister ? "Creeaza cont" : "Autentificare"}</h1>
          <p className="lead">
            Utilizatorii autentificati pot propune obiective noi pe harta, iar administratorii le verifica inainte de
            publicare.
          </p>
          {!hasSupabaseConfig ? (
            <div className="notice warning">
              Aplicatia ruleaza in modul demonstrativ pana cand sunt setate variabilele Supabase.
            </div>
          ) : null}
        </div>

        <div className="card">
          <div className="card-body">
            <form className="form" onSubmit={onSubmit}>
              {isRegister ? (
                <div className="field">
                  <label htmlFor="fullName">Nume complet</label>
                  <input
                    id="fullName"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    autoComplete="name"
                  />
                </div>
              ) : null}
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="password">Parola</label>
                <input
                  id="password"
                  type="password"
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete={isRegister ? "new-password" : "current-password"}
                />
              </div>
              {message ? <div className="notice">{message}</div> : null}
              <button className="button" type="submit" disabled={loading}>
                {isRegister ? <UserPlus size={18} /> : <LogIn size={18} />}
                {loading ? "Se proceseaza..." : isRegister ? "Creeaza cont" : "Intra in cont"}
              </button>
              <Link className="button secondary" href={isRegister ? "/autentificare" : "/inregistrare"}>
                {isRegister ? "Am deja cont" : "Vreau cont nou"}
              </Link>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
