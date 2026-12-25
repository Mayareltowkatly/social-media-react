import { Button, FieldError, Input, Label, Spinner, TextField } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm} from 'react-hook-form'
import { loginApi } from '../../services/auth.services';
import { isAxiosError } from 'axios';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import { loginSchema, type loginType } from '../../Schema/auth-schema'
import { useContext } from 'react';
import { authContext } from '../../context/tokenContext';



// login-page

export default function Login() {
  const navigate = useNavigate()
  const {setToken} = useContext(authContext)


  const {register, handleSubmit,formState:{errors, isSubmitting}} = useForm<loginType>({
    resolver: zodResolver(loginSchema),
    mode:"all",
    defaultValues:{
      email: "",
      password: ""
    },
  })


  async function loginfun(formData:loginType){
    try {
      const response = await loginApi(formData)
      console.log("Login Response:", response)

      if(response.success){
        const token = response.data.token;

        localStorage.setItem("userToken", token)
        setToken(token)
        console.log("Saved Token:", localStorage.getItem("userToken"))

        toast.success(response.message)
        setTimeout(()=>{
           navigate("/home");
        },1200)

      }

    } catch (error) {
      if(isAxiosError(error)){
        console.log(error.response)
        toast.error(error.response?.data?.message)
      }
    }
  }  
return (
    <>
      <div className='space-y-10'>
        <div className="login-header mt-4">
          <h2 className='text-2xl font-bold text-gray-600'>Login</h2>
        </div>
        <form className="flex w-70 flex-col gap-4" onSubmit={handleSubmit(loginfun)}>
            <TextField isRequired isInvalid={!!errors.email} type="email" className="w-full">
              <Label>Email</Label>
              <Input {...register('email')} placeholder="john@example.com" />
              <FieldError>{errors.email?.message}</FieldError>
            </TextField>


            <TextField isRequired isInvalid={!!errors.password} type="password" className="w-full">
              <Label>Password</Label>
              <Input {...register('password')} placeholder="Enter your password" />
              <FieldError>{errors.password?.message}</FieldError>
            </TextField>         
           
            <Button type='submit' isDisabled={isSubmitting} className={"bg-blue-600"}>
              {isSubmitting && <Spinner size="sm" />}
              Login
            </Button>
            <p className='text-gray-600 pt-4'>Doesnt have an account?<Link to={"/auth/register"} className='text-violet-500 underline'> Register Now</Link></p>
        </form>
      </div>
    </>
  )
}
