import { useContext } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { isAxiosError } from "axios"
import { toast } from "react-toastify"
import { Button, FieldError, Input, Label, Spinner, TextField } from "@heroui/react"
import { authContext } from "../context/tokenContext"
import { changePassword } from "../services/changePassword"


const schema = z
  .object({
    password: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "At least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

type FormValues = z.infer<typeof schema>

export default function ChangePassword() {
  const { setToken } = useContext(authContext)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", newPassword: "", confirmPassword: "" },
  })

  async function submit(values: FormValues) {
    try {
      const res = await changePassword(values.password, values.newPassword)

      const newToken = res.data?.token
      if (newToken) {
        localStorage.setItem("userToken", newToken)
        setToken(newToken)
      }

      toast.success(res.message)
      reset()
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response)
        toast.error(error.response?.data?.message)
      }
    }
  }

  return (
    <section className="mx-3 mt-6 rounded-3xl border border-indigo-100 bg-white p-5 shadow-xl shadow-indigo-100/60 sm:mx-8">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Change password</h2>

      <form onSubmit={handleSubmit(submit)} className="flex max-w-sm flex-col gap-4">
        <TextField isInvalid={!!errors.password} type="password">
          <Label>Current password</Label>
          <Input {...register("password")} />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.newPassword} type="password">
          <Label>New password</Label>
          <Input {...register("newPassword")} />
          <FieldError>{errors.newPassword?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.confirmPassword} type="password">
          <Label>Confirm new password</Label>
          <Input {...register("confirmPassword")} />
          <FieldError>{errors.confirmPassword?.message}</FieldError>
        </TextField>

        <Button type="submit" isDisabled={isSubmitting} className="bg-linear-to-r from-blue-500 to-violet-500 text-white">
          {isSubmitting && <Spinner size="sm" />}
          Save password
        </Button>
      </form>
    </section>
  )
}