import z from "zod";


export const registerSchema = z.object({
  name : z.string().nonempty('Name is required').min(3,'Name must be at least 3').max(20,'Name must be at most 20'),
  username : z.string().nonempty('username is required').min(3,'username must be at least 3').max(20,'Name must be at most 20'),
  email : z.email('Enter valid email').nonempty('Email is required'),
  dateOfBirth : z.string().nonempty('Date of birth is required').refine((date)=>{
    const birthday = new Date(date + "T00:00:00");
    birthday.setFullYear(birthday.getFullYear() + 18);
    return birthday <= new Date();
  },{error : 'Age must be above 17'}),
  gender : z.string().nonempty('Gender is required'),
  password : z.string().nonempty('password is required').min(6,'password must be at least 6'),
  rePassword :z.string().nonempty('Confirm password is required').min(6,'Confirm password must be at least 6')
}).refine((data)=>data.password === data.rePassword ,{path : ['rePassword'] , error : 'rePassword must be match Password'})

export type RegisterSchemaType = z.infer<typeof registerSchema>