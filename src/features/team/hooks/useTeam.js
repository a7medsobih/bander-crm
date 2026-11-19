import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { teamRepository } from "../api/teamRepository";
import { teamKeys } from "../constants/teamKeys";

const useTeamMutation = (mutationFn, successKey) => {
  const queryClient = useQueryClient();
  const { t } = useTranslation("team");
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.all });
      appToast.success(t(successKey));
    },
    onError: (error) => showErrorToast(error, t),
  });
};

export function useTeamList(params) {
  return useQuery({
    queryKey: teamKeys.list(params),
    queryFn: () => teamRepository.list(params),
  });
}
export const useCreateMember = () =>
  useTeamMutation(teamRepository.create, "messages.created");
export const useUpdateMember = () =>
  useTeamMutation(teamRepository.update, "messages.updated");
export const useToggleMember = () =>
  useTeamMutation(teamRepository.toggle, "messages.statusUpdated");
export const useDeleteMember = () =>
  useTeamMutation(teamRepository.remove, "messages.deleted");
export const useReorderMembers = () =>
  useTeamMutation(teamRepository.reorder, "messages.orderSaved");

export function useUploadMemberImage() {
  const { t } = useTranslation("team");
  return useMutation({
    mutationFn: teamRepository.uploadMedia,
    onError: (error) => showErrorToast(error, t),
  });
}
