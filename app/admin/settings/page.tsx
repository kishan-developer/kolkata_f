"use client";

import { useEffect, useState } from "react";
import { Card, PageHeader } from "../components/Card";

interface Me { uid: string; email: string; name: string; role: string; }

export default function SettingsPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/auth/me").then((r) => r.json()).then((d) => d.ok && setMe(d.data));
  }, []);

  const changePassword = async () => {
    if (!me || !password) return;
    const r = await fetch(`/api/admin/users/${me.uid}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (r.ok) { setMsg("Password updated."); setPassword(""); }
    else setMsg("Failed. You may need Super Admin to change your password from here.");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Account & system" />

      <Card>
        <div className="font-bold mb-3">My Account</div>
        {me && (
          <dl className="text-sm grid grid-cols-2 gap-y-2 max-w-md mb-4">
            <dt className="text-zinc-500">Name</dt><dd>{me.name}</dd>
            <dt className="text-zinc-500">Email</dt><dd>{me.email}</dd>
            <dt className="text-zinc-500">Role</dt><dd>{me.role.replace("_", " ")}</dd>
          </dl>
        )}
        <div className="flex gap-2 max-w-md">
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 border border-zinc-200 rounded-lg px-3 py-2 text-sm"
          />
          <button onClick={changePassword} disabled={!password} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50">Update</button>
        </div>
        {msg && <div className="text-sm text-zinc-600 mt-2">{msg}</div>}
      </Card>

      <Card>
        <div className="font-bold mb-3">Tracking & Integrations</div>
        <ul className="text-sm text-zinc-700 space-y-2">
          <li>• <strong>Custom tracker</strong>: enabled in the public layout. Events post to <code className="bg-zinc-100 px-1.5 py-0.5 rounded">/api/track</code>.</li>
          <li>• <strong>Google Analytics 4</strong>: add <code className="bg-zinc-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_GA_ID</code> to <code>.env.local</code> and add the GA script to <code>app/layout.tsx</code>.</li>
          <li>• <strong>Google Tag Manager</strong>: add <code className="bg-zinc-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_GTM_ID</code> similarly.</li>
          <li>• <strong>SMTP</strong>: set <code>SMTP_HOST/PORT/USER/PASS/FROM</code> for email triggers.</li>
        </ul>
      </Card>
    </div>
  );
}
