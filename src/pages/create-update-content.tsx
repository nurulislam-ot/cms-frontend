import { toast } from "sonner"
import { useNavigate, useParams } from "react-router"
import { useQueryClient } from "@tanstack/react-query"
import { Formik, Form, Field as FormikField } from "formik"

import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldSet,
  FieldLegend,
  FieldDescription,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CreateContentSchema } from "@/validations/content"
import useCreateContent from "@/hooks/mutation/use-create-content"
import useUpdateContent from "@/hooks/mutation/use-update-content"
import useFetchContentById from "@/hooks/query/use-fetch-content-by-id"

export default function CreateUpdateContentPage() {
  const navigate = useNavigate()
  const client = useQueryClient()
  const params = useParams<{ content_id: string }>()
  const { mutate: createContent } = useCreateContent({
    onSuccess() {
      navigate("/")
      client.invalidateQueries({ queryKey: ["contents"] })
      toast.success("Content created successfully")

    },
  })
  const { mutate: updateContent } = useUpdateContent({
    onSuccess() {
      navigate("/")
      toast.success("Content updated successfully")
    },
  })
  const { data, isLoading } = useFetchContentById(params.content_id as string)

  if (isLoading) return <div>Loading...</div>
  if (isLoading === false && !data && params.content_id !== "create") {
    return <div>Content not found</div>
  }

  return (
    <div className='w-full max-w-md mx-auto'>
      <Formik
        initialValues={{
          description: data ? data.description : "",
          youtube_link: data ? data.youtube_link : "",
        }}
        validationSchema={CreateContentSchema}
        onSubmit={(values) => {
          if (params.content_id !== "create") {
            updateContent({
              id: params.content_id as string,
              ...values,
            })
          } else {
            createContent(values)
          }
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>
                  {params.content_id === "create"
                    ? "Create Content"
                    : "Update Content"}
                </FieldLegend>
                <FieldDescription>
                  Please fill in the form to{" "}
                  {params.content_id === "create"
                    ? "create new content"
                    : "update the content"}
                  .
                </FieldDescription>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor='description'>Description</FieldLabel>
                    <FormikField
                      id='description'
                      name='description'
                      placeholder='Enter content description'
                      className='h-24'
                      as={Textarea}
                    />
                    {errors.description && touched.description ? (
                      <FieldError>{errors.description}</FieldError>
                    ) : null}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor='youtube_link'>
                      YouTube Embed URL
                    </FieldLabel>
                    <FormikField
                      id='youtube_link'
                      name='youtube_link'
                      as={Input}
                    />
                    {errors.youtube_link && touched.youtube_link ? (
                      <FieldError>{errors.youtube_link}</FieldError>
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
