import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { contactMessageRepository } from "../api/contactMessageRepository";
import { contactMessageKeys } from "../constants/contactMessageKeys";

export const useContactMessagesList = (params) => useQuery({ queryKey: contactMessageKeys.list(params), queryFn: () => contactMessageRepository.list(params) });
export const useContactMessageDetail = (id) => useQuery({ queryKey: contactMessageKeys.detail(id), queryFn: () => contactMessageRepository.get(id), enabled: Boolean(id) });
export const useUnreadContactMessagesCount = () => useQuery({ queryKey: contactMessageKeys.unreadCount(), queryFn: contactMessageRepository.unreadCount });

const useContactMessageMutation = (mutationFn, successKey) => {
  const queryClient = useQueryClient(); const { t } = useTranslation("contactMessages");
  return useMutation({ mutationFn, onSuccess: () => { queryClient.invalidateQueries({ queryKey: contactMessageKeys.lists() }); queryClient.invalidateQueries({ queryKey: contactMessageKeys.unreadCount() }); queryClient.invalidateQueries({ queryKey: contactMessageKeys.details() }); appToast.success(t(successKey)); }, onError: (error) => showErrorToast(error, t) });
};
export const useMarkContactMessageAsRead = () => useContactMessageMutation(contactMessageRepository.markAsRead, "messages.markedRead");
export const useDeleteContactMessage = () => useContactMessageMutation(contactMessageRepository.remove, "messages.deleted");
