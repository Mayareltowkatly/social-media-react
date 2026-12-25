import * as z from "zod"


// ==> Register-schema
export const registerSchema = z.object({
    name: z.string().nonempty("Name is Required").min(3,"name must be atlest 3 characters"),
    username: z.string().nonempty("Username is Required").min(3,"username must be atlest 3 characters").max(15,"username must not exceed 15 characters"),
    email: z.email("Email is Required"),
    gender:z.string().nonempty("Gender is Required"),
    dateOfBirth: z.string().nonempty().refine((date)=>{
        const currentyear = new Date().getFullYear();
        const userBirth = new Date(date).getFullYear()
        const userAge = currentyear - userBirth
        return userAge >= 16

    }, {message:"Your age must be older"}),
    password: z.string().nonempty("Password is required")
    .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must be at least 8 characters with uppercase, lowercase, a number and a special character (# ? ! @ $ % ^ & * -)"
        ),
    rePassword: z.string().nonempty("Please confirm your password"),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"]
})


// ==> Login-schema

export const loginSchema = z.object({
    email: z.email("Please enter a valid emai"),
password: z.string().nonempty("Password is required")
  .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must be at least 8 characters with uppercase, lowercase, a number and a special character (# ? ! @ $ % ^ & * -)"
    ),
})

export type RegisterType = z.infer<typeof registerSchema>
export type loginType = z.infer<typeof loginSchema>

