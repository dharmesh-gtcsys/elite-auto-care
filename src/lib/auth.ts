import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getAdminSecret(): Promise<string | null> {
  const cookieStore = await cookies();
  const secret = cookieStore.get("admin_secret")?.value;
  if (!secret || secret !== process.env.ADMIN_SECRET) {
    return null;
  }
  return secret;
}

export async function requireAdmin() {
  const secret = await getAdminSecret();
  if (!secret) {
    redirect("/admin");
  }
  return secret;
}
