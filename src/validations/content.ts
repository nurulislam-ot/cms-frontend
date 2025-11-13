import * as Yup from "yup"

export const CreateContentSchema = Yup.object().shape({
  description: Yup.string()
    .min(10, "Description is too short")
    .max(1000, "Description is too long")
    .required("Description is required"),
  youtube_link: Yup.string().url("Invalid URL").optional(),
})
