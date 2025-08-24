import { z } from "zod";
import { generalFields } from "../../middleware/validation.middleware";



export const login = {
  body: z
    .strictObject({
      email: generalFields.email,
      password: generalFields.password,
    
    }),
};



export const signup = {
  body: login.body.extend({
      username: generalFields.username.optional(),
      confirmPassword: generalFields.confirmPassword,
    })
    .superRefine((data, ctx) => {
      if (data.confirmPassword !== data.password) {
        ctx.addIssue({
          code: "custom",
          path: ["confirmEmail"],
          message: "password missmatch confirmPassword",
        });
      }
      if (data.username?.split(" ")?.length != 2) {
        ctx.addIssue({
          code: "custom",
          path: ["username"],
          message: "username must be 2 parts as abdollah mahmoud",
        });
      }
    }),
};
