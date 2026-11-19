import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { appToast } from "@/shared/lib/toast";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { jobRepository } from "../api/jobRepository";
import { jobKeys } from "../constants/jobKeys";

const useJobMutation = (fn, key) => { const client = useQueryClient(); const { t } = useTranslation("jobs"); return useMutation({ mutationFn: fn, onSuccess: () => { client.invalidateQueries({ queryKey: jobKeys.all }); appToast.success(t(key)); }, onError: (error) => showErrorToast(error, t) }); };
export const useJobsList = (params) => useQuery({ queryKey: jobKeys.list(params), queryFn: () => jobRepository.list(params) });
export const useJobDetail = (id) => useQuery({ queryKey: jobKeys.detail(id), queryFn: () => jobRepository.get(id), enabled: Boolean(id) });
export const useCreateJob = () => useJobMutation(jobRepository.create, "messages.created");
export const useUpdateJob = () => useJobMutation(jobRepository.update, "messages.updated");
export const useDeleteJob = () => useJobMutation(jobRepository.remove, "messages.deleted");
