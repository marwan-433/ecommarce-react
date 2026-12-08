import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is requierd")
      .min(3, "min chars is 3")
      .max(10, "max chars is 10"),

    email: z.string().nonempty("Email is requierd").email("Email is not found"),

    password: z
      .string()
      .nonempty("Password is requierd")
      .min(3, "min chars is 3")
      .max(15, "max chars is 15"),

    rePassword: z.string().nonempty("Repassword is requierd"),

    phone : z.string().nonempty("Phone Is Required")
  })
  .refine(
    (data) => {
      return data.password === data.rePassword;
    },
    {
      path: ["rePassword"],
      message: "Passwords not macth",
    },
  );

export const loginSchema = z.object({
  email: z.string().nonempty("Email is requierd").email("Email is not found"),

  password: z
    .string()
    .nonempty("Password is requierd")
    .min(3, "min chars is 3")
    .max(15, "max chars is 15"),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type LoginSchemaType = z.infer<typeof loginSchema>;