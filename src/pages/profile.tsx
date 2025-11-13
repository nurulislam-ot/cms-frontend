import { toast } from "sonner"
import { Formik, Form, Field as FormikField } from "formik"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldSet,
  FieldLegend,
  FieldDescription,
} from "@/components/ui/field"
import useAuth from "@/hooks/use-auth"
import { Textarea } from "@/components/ui/textarea"
import { ProfileUpdateSchema } from "@/validations/profile"
import useUpdateProfile from "@/hooks/mutation/use-update-profile"
import { Navigate } from "react-router"

export default function ProfilePage() {
  const user = useAuth()
  const { mutate: updateProfile } = useUpdateProfile({
    onSuccess: () => {
      toast.success("Profile updated successfully")
    },
  })
  if (!user) return <Navigate to='/' />

  return (
    <div className='w-full max-w-md mx-auto rounded-md'>
      <Formik
        initialValues={{
          name: user?.name || "",
          email: user?.email || "",
          bio: user?.bio || "",
        }}
        validationSchema={ProfileUpdateSchema}
        onSubmit={(values) => {
          updateProfile(values)
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Profile</FieldLegend>
                <FieldDescription>
                  Update your profile information below.
                </FieldDescription>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor='name'>Name</FieldLabel>
                    <FormikField id='name' name='name' as={Input} />
                    {errors.name && touched.name ? (
                      <FieldError>{errors.name}</FieldError>
                    ) : null}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor='email'>Email</FieldLabel>
                    <FormikField
                      id='email'
                      name='email'
                      type='email'
                      as={Input}
                    />
                    {errors.email && touched.email ? (
                      <FieldError>{errors.email}</FieldError>
                    ) : null}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor='bio'>Bio</FieldLabel>
                    <FormikField id='bio' name='bio' as={Textarea} />
                    {errors.bio && touched.bio ? (
                      <FieldError>{errors.bio}</FieldError>
                    ) : null}
                  </Field>

                  <Field>
                    <Button type='submit'>Submit</Button>
                  </Field>
                </FieldGroup>
              </FieldSet>
            </FieldGroup>
          </Form>
        )}
      </Formik>
    </div>
  )
}
