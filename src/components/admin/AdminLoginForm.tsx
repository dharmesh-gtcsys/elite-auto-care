"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AdminLoginForm() {
  const router = useRouter();
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!secret.trim()) {
      setError("Please enter the admin secret.");
      return;
    }
    document.cookie = `admin_secret=${encodeURIComponent(secret)}; path=/; max-age=86400; SameSite=Strict`;
    router.push("/admin/inquiries");
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-elite-red/10">
          <Lock className="h-7 w-7 text-elite-red" />
        </div>
        <CardTitle>Admin Login</CardTitle>
        <CardDescription>Enter your admin secret to access the dashboard.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="secret">Admin Secret</Label>
            <Input
              id="secret"
              type="password"
              value={secret}
              onChange={(e) => {
                setSecret(e.target.value);
                setError("");
              }}
              placeholder="Enter admin secret"
            />
          </div>
          {error && <p className="text-sm text-elite-red">{error}</p>}
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
