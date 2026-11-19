import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { JOB_LOCALIZED_FIELDS } from "../constants/jobForm";
import { createJobSchema } from "../schemas/jobSchema";
import {
  createLocalizedReview,
  getJobFormValues,
  prepareJobPayload,
} from "../utils/jobFormUtils";

const localizedFieldNames = JOB_LOCALIZED_FIELDS.map(({ name }) => name);

export function useJobForm({ job, isCreate, onSave, onCreated }) {
  const [review, setReview] = useState(() => ({
    initial: getJobFormValues(job),
    reviewed: createLocalizedReview(localizedFieldNames),
  }));
  const form = useForm({
    resolver: zodResolver(
      createJobSchema({
        getInitialValues: () => review.initial,
        getReviewed: () => review.reviewed,
      }),
    ),
    defaultValues: review.initial,
  });
  const { clearErrors, register, reset } = form;

  const registerLocalizedField = (field, language) => {
    const name = `${field}.${language}`;
    const registered = register(name);
    return {
      ...registered,
      onFocus: (event) => {
        review.reviewed[field][language] = true;
        clearErrors(name);
        registered.onFocus?.(event);
      },
      onChange: (event) => {
        review.reviewed[field][language] = true;
        registered.onChange(event);
      },
    };
  };

  const submit = async (data) => {
    const payload = prepareJobPayload(data, review.initial, isCreate);
    if (!Object.keys(payload).length) return;
    try {
      const saved = await onSave(payload);
      const nextValues = getJobFormValues(saved || { ...job, ...data });
      setReview((current) => ({ ...current, initial: nextValues }));
      reset(nextValues);
      if (isCreate && saved?._id) onCreated(`/jobs/${saved._id}`);
    } catch {
      // Mutations show localized API errors through their own toast handler.
    }
  };

  return { form, registerLocalizedField, submit };
}
