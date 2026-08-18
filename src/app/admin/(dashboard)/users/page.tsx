import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/supabase/auth";
import { setAdminStatus } from "@/lib/actions/admin";
import AdminRoleButton from "@/components/admin/AdminRoleButton";
import { UsersIcon } from "@/components/icons";

export default async function AdminUsersPage() {
  const supabase = await createClient();
  const currentUser = await getUser();
  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl mb-2 flex items-center gap-3">
        <UsersIcon className="w-7 h-7 text-blush" />
        Users
      </h1>
      <p className="text-sm text-ink/50 mb-8">
        Promote an account to admin to give them access to this portal.
      </p>

      <div className="bg-white border border-line overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-line text-left text-xs tracking-[0.15em] uppercase text-ink/50">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {(profiles ?? []).map((p) => {
              const isSelf = p.id === currentUser?.id;
              return (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium">{p.full_name || "—"}</td>
                  <td className="px-4 py-3 text-ink/60">{p.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[10px] tracking-[0.15em] uppercase font-medium px-2 py-1 ${
                        p.is_admin ? "bg-ink text-cream" : "bg-cream-soft text-ink/50"
                      }`}
                    >
                      {p.is_admin ? "Admin" : "Customer"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {isSelf ? (
                      <span className="text-xs text-ink/30">This is you</span>
                    ) : (
                      <AdminRoleButton
                        action={setAdminStatus.bind(null, p.id, !p.is_admin)}
                        label={p.is_admin ? "Revoke Admin" : "Make Admin"}
                        successMessage={
                          p.is_admin
                            ? `${p.email} is no longer an admin.`
                            : `${p.email} is now an admin.`
                        }
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
