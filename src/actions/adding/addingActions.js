"use server";
import { validationAddReview } from "@/app/components/home/assets/validations";

const reCallback = async (f, s) => {
  const data = Object.fromEntries(f);

  console.log(data);

  const mutateData = {};

  const p = s.safeParse(data);

  console.log(p);

  if (p.success) {
  } else {
    return {
      message: "err.invalid",
      issues: p.error.issues,
    };
  }
};

export const addingActions = async (prevState, formData) => {
  return reCallback(formData, validationAddReview);
};
