import * as Yup from "yup"

export const ProfileUpdateSchema = Yup.object().shape({
  username: Yup.string().optional(),
  name: Yup.string().min(2, "Too Short!").max(50, "Too Long!").optional(),
  email: Yup.string().email("Invalid email").optional(),
  bio: Yup.string().max(160, "Bio is too long").optional(),
})
