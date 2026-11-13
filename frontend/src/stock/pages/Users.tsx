import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useAuthStore } from "@/accounts/authStore";
import { Button } from "@/app/components/ui/button";
import { Skeleton } from "@/app/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/components/ui/table";
import { PageHeader } from "@/stock/components/common/page-header";
import { StockPagination } from "@/stock/components/common/stock-pagination";
import { ALL_FILTER_VALUE, StockToolbar } from "@/stock/components/common/stock-toolbar";
import { DeleteUserDialog } from "@/stock/components/users/delete-user-dialog";
import { UserDetailsDialog } from "@/stock/components/users/user-details-dialog";
import { UserFormDialog } from "@/stock/components/users/user-form-dialog";
import { roleLabels } from "@/stock/constants/user-roles";
import { useDebouncedValue } from "@/stock/hooks/use-debounced-value";
import { managedRolesQuery, managedUsersQuery } from "@/stock/queries/user-queries";
import { managedRoleSchema } from "@/stock/schemas/user.schema";
import type { UserDialogState } from "@/stock/types/user";

export default function Users() {
  const [searchParams, setSearchParams] = useSearchParams();
  const role = managedRoleSchema.safeParse(searchParams.get("role")).data ?? ALL_FILTER_VALUE;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [dialog, setDialog] = useState<UserDialogState>(null);
  const ownId = useAuthStore(state => state.user?.id);
  const query = useQuery(managedUsersQuery);
  const rolesQuery = useQuery(managedRolesQuery);
  const users = query.data ?? [];
  const trimmedSearch = useDebouncedValue(search, 400).trim().toLowerCase();
  const filtered = users.filter(user => (role === ALL_FILTER_VALUE || user.role === role) &&
    `${user.firstname} ${user.lastname} ${user.username} ${user.email}`.toLowerCase().includes(trimmedSearch));
  const currentPage = Math.min(page, Math.max(0, Math.ceil(filtered.length / pageSize) - 1));
  const visible = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Management" title="Users" description="Manage your team, account details, and workspace roles." actions={[{ label: "Add user", icon: <Plus className="size-4" />, onClick: () => setDialog({ mode: "create" }) }]} />
      <StockToolbar search={search} onSearchChange={value => { setSearch(value); setPage(0); }} searchPlaceholder="Search by name, username, or email..." searchLabel="Search users" clearSearchLabel="Clear search" filterValue={role} filterLabel="Filter users by role" filterAllLabel="All roles" filterOptions={(rolesQuery.data ?? []).map(value => ({ value, label: roleLabels[value] }))} onFilterChange={value => { setSearchParams(value === ALL_FILTER_VALUE ? {} : { role: value }); setPage(0); }} hasFilters={!!search || role !== ALL_FILTER_VALUE} onReset={() => { setSearch(""); setSearchParams({}); setPage(0); }} resultsLabel="User results" itemNoun="user" totalElements={filtered.length} isFetching={query.isFetching} />
      {rolesQuery.isError && <p role="alert" className="text-sm text-red-600">Unable to load role filters. <Button variant="link" onClick={() => void rolesQuery.refetch()}>Retry</Button></p>}
      {query.isError && <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-6 text-center"><p className="text-sm text-red-800">{query.data ? "Unable to refresh users. Displaying previously loaded accounts." : "Could not load users."}</p><Button variant="outline" className="mt-3" onClick={() => void query.refetch()}>Try again</Button></div>}
      {(!query.isError || query.data) && <section aria-label="Users" className="overflow-hidden rounded-md border border-[#E5E7EB] bg-white" aria-busy={query.isPending}>
        {query.isPending && <p role="status" className="sr-only">Loading users...</p>}
        <Table>
          <TableHeader><TableRow className="border-b border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F8FAFC]">{["User", "Email", "Role", "Status", "Actions"].map(column => <TableHead key={column} className={`h-11 whitespace-nowrap px-5 text-[10px] font-semibold uppercase tracking-wide text-[#64748B] ${column === "Actions" ? "text-right" : ""}`}>{column}</TableHead>)}</TableRow></TableHeader>
          <TableBody>
            {query.isPending ? Array.from({ length: 5 }, (_, index) => <TableRow key={index}>{Array.from({ length: 5 }, (_, cell) => <TableCell key={cell} className="px-5 py-4"><Skeleton className="h-5 w-24" /></TableCell>)}</TableRow>) : visible.length ? visible.map(user => (
              <TableRow key={user.id} className="border-b border-[#F1F5F9] hover:bg-[#FAFBFC]">
                <TableCell className="px-5 py-4"><div className="flex items-center gap-3"><span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#FFF4F0] text-xs font-semibold text-[#F54E1E]">{user.firstname.charAt(0)}{user.lastname.charAt(0)}</span><div><p className="text-[13px] font-medium text-[#0F172A]">{user.firstname} {user.lastname}{user.id === ownId && <span className="ml-2 text-[10px] text-[#94A3B8]">You</span>}</p><p className="mt-0.5 text-xs text-[#94A3B8]">@{user.username}</p></div></div></TableCell>
                <TableCell className="px-5 text-xs text-[#64748B]">{user.email}</TableCell>
                <TableCell className="px-5"><span className="rounded-md bg-[#F1F5F9] px-2 py-1 text-[11px] font-medium text-[#475569]">{roleLabels[user.role]}</span></TableCell>
                <TableCell className="px-5"><span className={`rounded-md px-2 py-1 text-[11px] font-medium ${user.onboarded ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{user.onboarded ? "Active" : "Pending onboarding"}</span></TableCell>
                <TableCell className="px-5"><div className="flex justify-end gap-1">{([{ mode: "view", label: "View", Icon: Eye }, { mode: "edit", label: "Edit", Icon: Pencil }, { mode: "delete", label: "Delete", Icon: Trash2 }] as const).map(({ mode, label, Icon }) => <Button key={mode} variant="ghost" size="icon" className={`size-8 rounded-md ${mode === "delete" ? "text-red-500 hover:bg-red-50 hover:text-red-600" : "text-[#64748B]"}`} aria-label={`${label} ${user.username}`} disabled={mode === "delete" && user.id === ownId} onClick={() => setDialog({ mode, user })}><Icon className="size-3.5" /></Button>)}</div></TableCell>
              </TableRow>
            )) : <TableRow><TableCell colSpan={5} className="h-36 text-center text-sm text-[#64748B]">{search || role !== ALL_FILTER_VALUE ? "No users match these filters." : "No users recorded yet."}</TableCell></TableRow>}
          </TableBody>
        </Table>
        <StockPagination page={currentPage} pageSize={pageSize} totalElements={filtered.length} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(0); }} />
      </section>}
      {(dialog?.mode === "create" || dialog?.mode === "edit") && <UserFormDialog key={dialog.mode === "edit" ? dialog.user.id : "new"} user={dialog.mode === "edit" ? dialog.user : undefined} onClose={() => setDialog(null)} />}
      {dialog?.mode === "view" && <UserDetailsDialog user={dialog.user} onClose={() => setDialog(null)} onEdit={() => setDialog({ mode: "edit", user: dialog.user })} />}
      {dialog?.mode === "delete" && <DeleteUserDialog user={dialog.user} onClose={() => setDialog(null)} />}
    </div>
  );
}
