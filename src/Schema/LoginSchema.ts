import z from "zod";

export const loginSchema = z.object({

  email : z.email('Enter valid email').nonempty('Email is required'),
  password : z.string().nonempty('password is required').min(6,'password must be at least 6'),
 
})

export type LoginSchemaType = z.infer<typeof loginSchema>