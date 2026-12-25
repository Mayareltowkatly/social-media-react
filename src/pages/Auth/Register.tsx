import { Button, FieldError, Input, Label, ListBox, Select, TextField } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form'
import { registerSchema, type RegisterType } from '../../Schema/auth-schema';
import { registerApi } from '../../services/auth.services';
import { isAxiosError } from 'axios';
import { toast } from 'react-toastify';



export default function Register() {

  const {register, handleSubmit,control,formState:{errors}} = useForm({
    resolver: zodResolver(registerSchema),
    mode:"all",
    defaultValues:{
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: ""
    },
  })


  async function registerfun(formData:RegisterType){
    try {
      const response = await registerApi(formData)
      console.log(response)
      if(response.data.success){
        toast.success(response.data.message)
      }

    } catch (error) {
      if(isAxiosError(error)){
        console.log(error.response)
        toast.error(error.response?.data.message)
      }
    }
  }  
  
  return (
    <>
      <div className='space-y-5'>
        <div className="register-header">
          <h2 className='text-2xl font-bold text-gray-600'>Create a new account</h2>
          <p className='text-lg text-gray-400'>It is quick and easy.</p>
        </div>
        <form className="flex w-70 flex-col gap-4" onSubmit={handleSubmit(registerfun)}>
          <TextField isRequired isInvalid={!!errors.name} className="w-full">
              <Label>Full name</Label>
              <Input {...register('name')} placeholder="Full name" />
              <FieldError>{errors.name?.message}</FieldError>
            </TextField>
            <TextField isRequired isInvalid={!!errors.username} className="w-full">
              <Label>Username</Label>
              <Input {...register('username')} placeholder="User name" />
              <FieldError>{errors.username?.message}</FieldError>
            </TextField>
            <TextField isRequired isInvalid={!!errors.email} type="email" className="w-full">
              <Label>Email</Label>
              <Input {...register('email')} placeholder="john@example.com" />
              <FieldError>{errors.email?.message}</FieldError>
            </TextField>

            <Controller 
              name= "gender"
              control= {control}
              render= {({field}) =>(
                <Select
                    isRequired
                    isInvalid={!!errors.gender}
                    className="w-full"
                    placeholder="Select one"
                    variant="primary"
                    value={field.value || null}
                    onChange={(key) => field.onChange(key)}
                    onBlur={field.onBlur}>
                  <Label>Select gender</Label>
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="male" textValue="Male">
                        Male
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="female" textValue="Female">
                        Female
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                  <FieldError>{errors.gender?.message}</FieldError>
                </Select>    
              )}
            />
            <TextField isRequired isInvalid={!!errors.dateOfBirth} type="date" className="w-full">
              <Label>Date of birth</Label>
              <Input {...register('dateOfBirth')} />
              <FieldError>{errors.dateOfBirth?.message}</FieldError>
            </TextField>
            <TextField isRequired isInvalid={!!errors.password} type="password" className="w-full">
              <Label>Password</Label>
              <Input {...register('password')} placeholder="Enter your password" />
              <FieldError>{errors.password?.message}</FieldError>
            </TextField>         
            <TextField isRequired isInvalid={!!errors.rePassword} type="password" className="w-full">
              <Label>Confirm password</Label>
              <Input {...register('rePassword')} placeholder="Confirm your password" />
              <FieldError>{errors.rePassword?.message}</FieldError>
            </TextField>
            <Button type='submit' className={"bg-blue-600"}>
              Create New Account
            </Button>
        </form>
      </div>
    </>
  )
}
