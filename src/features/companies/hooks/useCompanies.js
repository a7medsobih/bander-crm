import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { companyRepository } from "../api/companyRepository";
import { companyKeys } from "../constants/companyKeys";

const useCompanyMutation = (mutationFn, successKey) => {
  const queryClient = useQueryClient();
  const { t } = useTranslation("companies");
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.all });
      appToast.success(t(successKey));
    },
    onError: (error) => showErrorToast(error, t),
  });
};

export const useCompaniesList = (params) =>
  useQuery({
    queryKey: companyKeys.list(params),
    queryFn: () => companyRepository.list(params),
  });
export const useCompanyDetail = (id, enabled = true) =>
  useQuery({
    queryKey: companyKeys.detail(id),
    queryFn: () => companyRepository.get(id),
    enabled: Boolean(id) && enabled,
  });
export const useCreateCompany = () =>
  useCompanyMutation(companyRepository.create, "messages.created");
export const useUpdateCompany = () =>
  useCompanyMutation(companyRepository.update, "messages.updated");
export const useToggleCompany = () =>
  useCompanyMutation(companyRepository.toggle, "messages.statusUpdated");
export const useDeleteCompany = () =>
  useCompanyMutation(companyRepository.remove, "messages.deleted");
export const useReorderCompanies = () =>
  useCompanyMutation(companyRepository.reorder, "messages.orderSaved");
