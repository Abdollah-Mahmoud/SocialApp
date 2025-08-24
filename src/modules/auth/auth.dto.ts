
// export interface IsignupBodeyInputsDto {
//   username: string;
//   email: string;
//   password: string;
// }

import * as validators from "./auth.validation";
import { z } from "zod";

export type IsignupBodeyInputsDto = z.Infer<typeof validators.signup.body>;
