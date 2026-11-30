import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { companyRepository } from "../api/companyRepository";
import { companyKeys } from "../constants/companyKeys";

export function useCompanies(params, enabled = true) {
  return useQuery({
    queryKey: companyKeys.list(params),
    queryFn: () => companyRepository.getCompanies(params),
    enabled,
    placeholderData: (previousData) => previousData,
  });
}

export function useCompany(id, enabled = true) {
  return useQuery({
    queryKey: companyKeys.detail(id),
    queryFn: () => companyRepository.getCompany(id),
    enabled: Boolean(id) && enabled,
  });
}

function useCompanyMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.lists() });
      queryClient.invalidateQueries({ queryKey: companyKeys.details() });
    },
  });
}

export function useCreateCompany() {
  return useCompanyMutation(companyRepository.createCompany);
}

export function useUpdateCompany() {
  return useCompanyMutation(({ id, payload }) =>
    companyRepository.updateCompany(id, payload),
  );
}
