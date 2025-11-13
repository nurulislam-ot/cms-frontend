import { Navigate } from "react-router"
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
import useAuth from "@/hooks/use-auth"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { LoginSchema } from "@/validations/login"
import useLogin from "@/hooks/mutation/use-login"

export default function LoginPage() {
  const user = useAuth()
  const { mutate: login } = useLogin({})
  if (user) return <Navigate to='/' />


  return (
    <div className='w-full max-w-md mx-auto border p-6 rounded-md'>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
        }}
        validationSchema={LoginSchema}
        onSubmit={(values) => {
          login(values)
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Login</FieldLegend>
                <FieldDescription>
                  Please fill in the form to login to your account.
                </FieldDescription>

                <FieldGroup>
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
