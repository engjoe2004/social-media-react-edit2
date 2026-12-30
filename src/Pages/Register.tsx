import { Button, FieldError, Input,Spinner,TextField } from '@heroui/react'

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form'

import { sendLoginData, sendRegisterData } from '../Services/AuthService';
import { useContext, useState } from 'react';
import { authContext } from '../Context/AuthContext';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import {  registerSchema, type RegisterSchemaType } from '../Schema/RegisterSchema';



export default function Regiester() {

  const [isLoading, setIsLoading] = useState(false)
  const { setIsLoggedIn, setUserToken } = useContext(authContext)!

  let {handleSubmit,register,formState : {errors,touchedFields}} = useForm<RegisterSchemaType>
  ({
    defaultValues :{
      name :'',
      username : '',
      email : '',
      dateOfBirth : '',
      gender : '',
      password : '',
      rePassword : ''

    },
    resolver : zodResolver(registerSchema),
    mode : 'all'
  
    
  })

  let navigate = useNavigate();

  async function signUp(userData:RegisterSchemaType) {
    setIsLoading(true)
  let data = await sendRegisterData(userData)
  if(data.success == true){
    toast.success(data.message);
    // use the token from sign up, or sign in with the same details
    let token = (data as any).data?.token
    if (!token) {
      const login: any = await sendLoginData({ email: userData.email, password: userData.password })
      token = login?.data?.token
    }
    if (token) {
      localStorage.setItem('userToken', token)
      setUserToken(token)
      setIsLoggedIn(true)
      navigate('/')
    } else {
      navigate('/login')
    }
  }else{
  
    toast.error(data?.message || 'Sign up failed');
  }
 console.log(data);
 setIsLoading(false)
 
    
  }
 
  return (
    <>
    <h2 className=' text-2xl text-blue-900 font-bold my-4 text-center'>Sign up to create your account</h2>

    <form onSubmit={handleSubmit(signUp)}>

       <TextField aria-label="Name" isInvalid={Boolean(errors?.name &&touchedFields?.name )}>
      <Input aria-label="Name" type='text' className="w-full p-5 my-3" {...register('name')} placeholder="Enter your name" variant="secondary"/>
       <FieldError>{errors.name?.message}</FieldError>
      </TextField>

<TextField aria-label="username" isInvalid={Boolean(errors?.username &&touchedFields?.username )}>
    <Input aria-label="username" type='text' className="w-full p-5 my-3" {...register('username')} placeholder="Enter your username" variant="secondary"/>
     <FieldError>{errors.username?.message}</FieldError>
    </TextField>

    <TextField aria-label="email" isInvalid={Boolean(errors?.email &&touchedFields?.email )}>
    <Input aria-label="email" type='email' className="w-full p-5 my-3" {...register('email')} placeholder="Enter your Email" variant="secondary"/>
    <FieldError>{errors.email?.message}</FieldError>
    </TextField>

    <TextField aria-label="dateOfBirth" isInvalid={Boolean(errors?.dateOfBirth &&touchedFields?.dateOfBirth )}>
     <Input aria-label="dateOfBirth" type='date' className="w-full p-5 my-3" {...register('dateOfBirth')} placeholder="Enter your date of birth" variant="secondary"/>
         <FieldError>{errors.dateOfBirth?.message}</FieldError>
     </TextField>

      <TextField aria-label="gender" isInvalid={Boolean(errors?.gender &&touchedFields?.gender )}>
       <select aria-label="gender" {...register('gender')} className='w-full p-5 mb-3 block bg-border-secondary rounded-xl'>

        <option value="male">male</option>
        <option value="female" >female</option>
       </select>
       <FieldError>{errors.gender?.message}</FieldError>
      </TextField>

   <TextField aria-label="password" isInvalid={Boolean(errors?.password &&touchedFields?.password )}>
   <Input aria-label="password" type='password' className="w-full p-5 my-3" {...register('password')} placeholder="Enter your Password" variant="secondary"/>
   <FieldError>{errors.password?.message}</FieldError>
   </TextField>

   <TextField aria-label="confirmPassword" isInvalid={Boolean(errors?.rePassword &&touchedFields?.rePassword )}>
   <Input aria-label="confirmPassword" type='password' className="w-full p-5 my-3" {...register('rePassword')} placeholder="Enter your Confirm Password" variant="secondary"/>
   <FieldError>{errors.rePassword?.message}</FieldError>
   </TextField>

   <Button isDisabled ={isLoading} type='submit' className='w-full'>{isLoading?<span><Spinner color="warning"/>Loading..</span>:'Register'}</Button>

   <span>You Have an Account?<Link className='text-blue-800 font-bold' to={'/login'}>Login Now..</Link></span>
    </form>
    </>
  )
}
