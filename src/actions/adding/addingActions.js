"use server";
import { validationAddReview } from "@/app/components/home/assets/validations";
import { addProduct } from "../db/addProduct";

const reCallback = async (f, s) => {
  const data = Object.fromEntries(f);

  console.log(data);
  const p = s.safeParse(data);

  console.log(p);

  if (p.success) {
    console.log("SUCCESS");
    const bodyData = {
      title: data.productTitle,
      subtitle: data.subtitle,
      imagesrc: data.base64,
      companie: data.companie,
      url: data.urlLink,
      categoy: data.category,
    };

    try {
      const res = await addProduct(bodyData);
      console.log(res, "THEN-------------------------");
      return res;
    } catch (error) {
      console.log(error, "ERR THEN CATCH");
    }
  } else {
    console.log(p.error.issues, "INVALID");
    return {
      message: "err.invalid",
      issues: p.error.issues,
    };
  }
};

export const addingActions = async (prevState, formData) => {
  return reCallback(formData, validationAddReview);
};
