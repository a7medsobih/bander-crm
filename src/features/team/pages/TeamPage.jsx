import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { LoaderCircle, Plus, RefreshCcw, Users } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";
import { Pagination } from "@/shared/components/pagination";
import { TeamMemberDialog } from "../components/TeamMemberDialog";
import { TeamTable } from "../components/TeamTable";
import {
  useCreateMember,
  useDeleteMember,
  useReorderMembers,
  useTeamList,
  useToggleMember,
  useUpdateMember,
} from "../hooks/useTeam";

const memberId = (member) => member._id || member.id;

export default function TeamPage() {
  const { t } = useTranslation("team");
  const [page, setPage] = useState(1);
  const [orderedMembers, setOrderedMembers] = useState([]);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const [dialogMember, setDialogMember] = useState(undefined);
  const [deleteMember, setDeleteMember] = useState(null);
  const list = useTeamList({ page, limit: 20 });
  const createMember = useCreateMember();
  const updateMember = useUpdateMember();
  const toggleMember = useToggleMember();
  const deleteMutation = useDeleteMember();
  const reorder = useReorderMembers();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const members = list.data?.members ?? [];
  const displayedMembers = hasOrderChanges ? orderedMembers : members;
  const nextOrder =
    Math.max(0, ...members.map((member) => Number(member.order) || 0)) + 1;
  const closeDialog = () => setDialogMember(undefined);
  const saveMember = async (payload) => {
    if (dialogMember) await updateMember.mutateAsync(payload);
    else await createMember.mutateAsync(payload);
    closeDialog();
  };
  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    setOrderedMembers((current) => {
      const source = hasOrderChanges ? current : members;
      const oldIndex = source.findIndex((m) => memberId(m) === active.id);
      const newIndex = source.findIndex((m) => memberId(m) === over.id);
      return arrayMove(source, oldIndex, newIndex).map((member, index) => ({
        ...member,
        order: index + 1,
      }));
    });
    setHasOrderChanges(true);
  };
  const cancelOrder = () => {
    setOrderedMembers([]);
    setHasOrderChanges(false);
  };
  const saveOrder = async () => {
    await reorder.mutateAsync(
      displayedMembers.map((member) => ({
        id: memberId(member),
        order: member.order,
      })),
    );
    setHasOrderChanges(false);
    setOrderedMembers([]);
  };
  const confirmDelete = async () => {
    await deleteMutation.mutateAsync(memberId(deleteMember));
    setDeleteMember(null);
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        titleClassName="text-foreground"
        actions={<Button onClick={() => setDialogMember(null)}>
            <Plus />
            {t("addMember")}
          </Button>}
      />
      {list.isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="size-10 animate-spin rounded-full border-4 border-border border-t-primary" />
        </div>
      ) : list.isError ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft">
          <p className="text-muted-foreground">{t("states.error")}</p>
          <Button variant="outline" onClick={() => list.refetch()}>
            <RefreshCcw />
            {t("retry")}
          </Button>
        </div>
      ) : members.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft">
          <Users className="text-primary" size={34} />
          <div>
            <h3 className="font-bold">{t("states.emptyTitle")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("states.emptyDescription")}
            </p>
          </div>
          <Button onClick={() => setDialogMember(null)}>
            <Plus />
            {t("addMember")}
          </Button>
        </div>
      ) : (
        <div className="space-y-2 rounded-2xl border bg-card p-6 shadow-soft">
          {hasOrderChanges && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 p-3">
              <p className="text-sm font-medium text-muted-foreground">
                {t("orderChanged")}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={cancelOrder}
                  disabled={reorder.isPending}
                >
                  {t("cancelOrder")}
                </Button>
                <Button
                  size="sm"
                  onClick={saveOrder}
                  disabled={reorder.isPending}
                >
                  {reorder.isPending && (
                    <LoaderCircle className="animate-spin" />
                  )}
                  {t("saveOrder")}
                </Button>
              </div>
            </div>
          )}
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
          >
            <SortableContext
              items={displayedMembers.map(memberId)}
              strategy={verticalListSortingStrategy}
            >
              <TeamTable
                members={displayedMembers}
                onEdit={setDialogMember}
                onDelete={setDeleteMember}
                onToggle={(id) => toggleMember.mutate(id)}
                togglingId={
                  toggleMember.isPending ? toggleMember.variables : null
                }
              />
            </SortableContext>
          </DndContext>
          <Pagination
            currentPage={list.data?.page ?? page}
            totalPages={list.data?.totalPages ?? 1}
            totalItems={list.data?.total}
            pageSize={list.data?.limit ?? 20}
            onPageChange={setPage}
          />
        </div>
      )}
      {dialogMember !== undefined && (
        <TeamMemberDialog
          key={dialogMember ? memberId(dialogMember) : `new-${nextOrder}`}
          open
          member={dialogMember}
          nextOrder={nextOrder}
          onClose={closeDialog}
          onSave={saveMember}
          saving={createMember.isPending || updateMember.isPending}
        />
      )}
      <ConfirmDialog
        open={Boolean(deleteMember)}
        onOpenChange={(open) => !open && setDeleteMember(null)}
        title={t("delete.title")}
        description={t("delete.description", {
          name: deleteMember?.name?.ar || deleteMember?.name?.en || "",
        })}
        confirmLabel={t("delete.confirm")}
        onConfirm={confirmDelete}
        loading={deleteMutation.isPending}
      />
    </section>
  );
}
