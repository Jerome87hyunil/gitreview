import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ROUTES } from "@/shared/constants/routes";
import { DashboardClient } from "@/modules/dashboard";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect(ROUTES.LOGIN);
  }

  return (
    <DashboardClient
      userName={session.user.name ?? ""}
      userImage={session.user.image ?? ""}
    />
  );
}
