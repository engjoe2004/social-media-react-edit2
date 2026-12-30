import { Button, FieldError, Input,Spinner,TextField } from '@heroui/react'

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form'

import { sendLoginData } from '../Services/AuthService';
import { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

import { loginSchema, type LoginSchemaType } from '../Schema/LoginSchema';
import { authContext } from '../Context/AuthContext';



export default function Login() {

  const [isLoading, setIsLoading] = useState(false)
   let {setIsLoggedIn,setUserToken} = useContext(authContext)!

  let {handleSubmit,register,formState : {errors,touchedFields}} = useForm<LoginSchemaType>
  ({
    defaultValues :{

      email : '',
  
      password : ''
     

    },
    resolver : zodResolver(loginSchema),
    mode : 'all'
  
    
  })

  let navigate = useNavigate();

  async function signIn(userData:LoginSchemaType) {
    
     
    setIsLoading(true)
  let data = await sendLoginData(userData)
  if(data.success == true){

    localStorage.setItem('userToken',data.data.token)
    setUserToken(data.data.token)
    toast.success(data.message);
    
    navigate('/') 
    setIsLoggedIn(true)
  }else{
  
    toast.error(data?.message || 'Login failed');
    setIsLoading(false)
  }
 console.log(data);

 
    
  }
 
  return (
    <>
    <h2 className=' text-2xl text-blue-900 font-bold my-4 text-center'>Login  to  your account</h2>

    <form onSubmit={handleSubmit(signIn)}>



    <TextField aria-label="email" isInvalid={Boolean(errors?.email &&touchedFields?.email )}>
    <Input aria-label="email" type='email' className="w-full p-5 my-3" {...register('email')} placeholder="Enter your Email" variant="secondary"/>
    <FieldError>{errors.email?.message}</FieldError>
    </TextField>



   <TextField aria-label="password" isInvalid={Boolean(errors?.password &&touchedFields?.password )}>
   <Input aria-label="password" type='password' className="w-full p-5 my-3" {...register('password')} placeholder="Enter your Password" variant="secondary"/>
   <FieldError>{errors.password?.message}</FieldError>
   </TextField>



   <Button isDisabled ={isLoading} type='submit' className='w-full'>{isLoading?<span><Spinner color="warning"/>Loading..</span>:'Signin'}</Button>

      <span>You Don't Have Account?<Link className='text-blue-800 font-bold' to={'/register'}>Register Now....</Link></span>
    </form>
 
    </>
  )
}

