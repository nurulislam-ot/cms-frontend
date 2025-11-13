import { Formik, Form, Field as FormikField } from "formik"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SignupSchema } from "@/validations/signup"
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldSet,
  FieldLegend,
  FieldDescription,
} from "@/components/ui/field"
import useSignup from "@/hooks/mutation/use-signup"
import useAuth from "@/hooks/use-auth"
import { Navigate } from "react-router"

export default function SignUpPage() {
  const user = useAuth()
  const { mutate: signup } = useSignup({})
  if (user) return <Navigate to='/' />

  return (
    <div className='w-full max-w-md mx-auto border p-6 rounded-md'>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
        }}
        validationSchema={SignupSchema}
        onSubmit={(values) => {
          // same shape as initial values
          signup(values)
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Signup</FieldLegend>
                <FieldDescription>
                  Please fill in the form to create an account.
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
                    <FieldLabel htmlFor='password'>Password</FieldLabel>
                    <FormikField
                      id='password'
                      name='password'
                      type='password'
                      as={Input}
                    />
                    {errors.password && touched.password ? (
                      <FieldError>{errors.password}</FieldError>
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
