"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HeartHandshake, Landmark, LayoutDashboard, LogIn, LogOut, Map, Shield } from "lucide-react";
import { supabase } from "@/lib/supabase";

export function NavBar() {
  const [email, setEmail] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const client = supabase;

    if (!client) {
      return;
    }

    const loadUser = async () => {
      const { data } = await client.auth.getUser();
      const user = data.user;
      setEmail(user?.email ?? null);

      if (user) {
        const { data: profile } = await client
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        setRole(profile?.role ?? "user");
      } else {
        setRole(null);
      }
    };

    void loadUser();

    const {
      data: { subscription }
    } = client.auth.onAuthStateChange(() => {
      void loadUser();
    });

    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    if (!supabase) {
      return;
    }
    await supabase.auth.signOut();
    setEmail(null);
    setRole(null);
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Landmark size={22} />
          </span>
          <span>HeritageMap Bucuresti</span>
        </Link>
        <nav className="nav-links" aria-label="Navigatie principala">
          <Link href="/">
            <Map size={17} /> Harta
          </Link>
          <Link href="/patrimoniu">
            <Landmark size={17} /> Patrimoniu
          </Link>
          <Link href="/donatii">
            <HeartHandshake size={17} /> Donatii
          </Link>
          {email ? (
            <>
              <Link href="/dashboard">
                <LayoutDashboard size={17} /> Dashboard
              </Link>
              {role === "admin" ? (
                <Link href="/admin">
                  <Shield size={17} /> Admin
                </Link>
              ) : null}
              <button type="button" onClick={logout} title={email}>
                <LogOut size={17} /> Iesire
              </button>
            </>
          ) : (
            <Link href="/autentificare">
              <LogIn size={17} /> Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
