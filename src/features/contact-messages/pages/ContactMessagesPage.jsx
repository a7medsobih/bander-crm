import { Inbox, LoaderCircle, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Pagination } from "@/shared/components/pagination";
import { Button } from "@/shared/components/ui/button";
import { ContactMessageDetails } from "../components/ContactMessageDetails";
import { ContactMessagesFilters } from "../components/ContactMessagesFilters";
import { ContactMessagesHeader } from "../components/ContactMessagesHeader";
import { ContactMessagesTable } from "../components/ContactMessagesTable";
import { DeleteContactMessageDialog } from "../components/DeleteContactMessageDialog";
import { useContactMessageDetail, useContactMessagesList, useDeleteContactMessage, useMarkContactMessageAsRead, useUnreadContactMessagesCount } from "../hooks/useContactMessages";

const messageId = (message) => message?._id || message?.id;

export default function ContactMessagesPage() {
  const { t } = useTranslation("contactMessages");
  const [page, setPage] = useState(1); const [search, setSearch] = useState(""); const [status, setStatus] = useState("all"); const [selectedId, setSelectedId] = useState(null); const [messageToDelete, setMessageToDelete] = useState(null);
  const params = { page, limit: 20, status: status === "all" ? undefined : status, search: search || undefined };
  const list = useContactMessagesList(params); const unread = useUnreadContactMessagesCount(); const detail = useContactMessageDetail(selectedId); const markAsRead = useMarkContactMessageAsRead(); const remove = useDeleteContactMessage();
  const changeSearch = (value) => { setSearch(value); setPage(1); };
  const changeStatus = (value) => { setStatus(value); setPage(1); };
  const openMessage = (message) => { if (markAsRead.isPending) return; setSelectedId(messageId(message)); if (message.status === "new") markAsRead.mutate(messageId(message)); };
  const confirmDelete = async () => { await remove.mutateAsync(messageId(messageToDelete)); if (selectedId === messageId(messageToDelete)) setSelectedId(null); setMessageToDelete(null); };
  const messages = list.data?.messages ?? []; const pendingId = markAsRead.isPending ? markAsRead.variables : remove.isPending ? remove.variables : null;
  return <section className="space-y-6"><ContactMessagesHeader unreadCount={unread.data ?? 0} isLoading={unread.isLoading} /><ContactMessagesFilters search={search} status={status} onSearchChange={changeSearch} onStatusChange={changeStatus} />
    {list.isLoading ? <div className="flex h-64 items-center justify-center"><LoaderCircle className="animate-spin text-primary" size={36} /></div> : list.isError ? <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft"><p className="text-muted-foreground">{t("states.error")}</p><Button variant="outline" onClick={() => list.refetch()}><RefreshCcw />{t("retry")}</Button></div> : messages.length === 0 ? <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft"><Inbox className="text-primary" size={34} /><div><h3 className="font-bold">{t("states.emptyTitle")}</h3><p className="mt-1 text-sm text-muted-foreground">{t("states.emptyDescription")}</p></div></div> : <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-soft"><ContactMessagesTable messages={messages} onOpen={openMessage} onDelete={setMessageToDelete} pendingId={pendingId} /><Pagination currentPage={list.data?.page ?? page} totalPages={list.data?.totalPages ?? 1} totalItems={list.data?.total} pageSize={list.data?.limit ?? 20} onPageChange={setPage} /></div>}
    <ContactMessageDetails open={Boolean(selectedId)} onClose={() => setSelectedId(null)} onDelete={() => detail.data && setMessageToDelete(detail.data)} deleting={remove.isPending} query={detail} /><DeleteContactMessageDialog message={messageToDelete} onClose={() => setMessageToDelete(null)} onConfirm={confirmDelete} loading={remove.isPending} />
  </section>;
}
