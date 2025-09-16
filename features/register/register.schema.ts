import {
    patternPhone,
    patternTaxCode,
    patternVNCharacter,
} from "@/helpers/validate";
import { z } from "zod";

const schema = z
  .object({
    taxcode: z
      .string()
      .min(1, "Vui lòng nhập mã số thuế")
      .regex(patternTaxCode, "Mã số thuế không hợp lệ"),
    company_name: z
      .string()
      .min(4, "Tên công ty tối thiểu 4 ký tự")
      .max(255, "Tên công ty quá dài"),
    fullname: z
      .string()
      .min(1, "Vui lòng nhập họ và tên")
      .max(255, "Họ tên quá dài")
      .refine(
        (v) => patternVNCharacter.test(v),
        "Họ tên chỉ gồm chữ & dấu hợp lệ"
      ),
    email: z.string().min(1, "Vui lòng nhập email").email("Email không hợp lệ"),
    phone: z
      .string()
      .min(1, "Vui lòng nhập số điện thoại")
      .regex(patternPhone, "Số điện thoại không hợp lệ"),
    agreed_privacy_policy: z.boolean().refine((val) => val === true, {
      message: "Bạn cần đồng ý với Chính sách dữ liệu cá nhân",
    }),
    re_captcha_token: z.string().min(1, "Vui lòng xác nhận Captcha"),
  })
  .required();

export default schema;
