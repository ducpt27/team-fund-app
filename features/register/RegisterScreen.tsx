import CustomButton from "@/components/CustomButton";
import CustomCheckbox from "@/components/CustomCheckbox";
import CustomTextInput from "@/components/CustomTextInput";
import { LinkText } from "@/components/LinkText";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import schema from "@/features/register/register.schema";
import { patternTaxCode } from "@/helpers/validate";
import ConfigService from "@/services/ConfigService";
import UserService from "@/services/UserService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

type FormValues = z.infer<typeof schema>;

type SuggestItem = { tax_code: string; tax_name: string };

function useTaxCodeAutocomplete() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SuggestItem[]>([]);

  const search = useCallback(async (q: string) => {
    if (!q || q.trim().length < 3) {
      setData([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    try {
      const res = await ConfigService.getTaxCode(q.trim());
      setData(res?.data?.items ?? []);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const close = useCallback(() => setOpen(false), []);
  return { open, loading, data, search, close, setData };
}

export default function RegisterScreen() {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      taxcode: "",
      company_name: "",
      fullname: "",
      email: "",
      phone: "",
      agreed_privacy_policy: false,
      re_captcha_token: "",
    },
    mode: "onChange",
  });

  const { search, close } = useTaxCodeAutocomplete();
  const router = useRouter();

  const syncCompanyByTaxCode = useCallback(
    async (value: string) => {
      if (patternTaxCode.test(value)) {
        try {
          const res = await ConfigService.getDetailCompanyByTaxCode(value);
          if (res?.data?.tax_name) setValue("company_name", res.data.tax_name);
        } catch {}
      }
    },
    [setValue]
  );

  const onSubmit = useCallback(async (values: FormValues) => {
    try {
      await UserService.register({ ...values, domain_name: "app" });
      Toast.show({
        type: "success",
        text1: "Đăng ký tài khoản thành công!",
      });
      router.push("/(auth)/register-success");
    } catch {}
  }, []);

  const filterDigits = useCallback(
    (v: string) => v.replace(/[^0-9+]/g, ""),
    []
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Đăng ký tài khoản dùng thử</ThemedText>
      <ThemedText style={styles.subTitle}>
        Bạn đã có tài khoản?{" "}
        <LinkText onPress={() => router.replace("/(auth)/login")}>
          Đăng nhập
        </LinkText>
      </ThemedText>
      <ThemedView style={styles.form}>
        <Controller
          control={control}
          name="taxcode"
          render={({ field: { value, onChange, onBlur } }) => (
            <ThemedView style={{ zIndex: 10 }}>
              <CustomTextInput
                placeholder="Nhập mã số thuế"
                value={value}
                onChangeText={(v) => {
                  onChange(v);
                  search(v);
                }}
                onBlur={() => {
                  onBlur();
                  syncCompanyByTaxCode(value);
                  setTimeout(close, 150);
                }}
                autoCapitalize="none"
                keyboardType="number-pad"
                error={errors.taxcode?.message}
              />
            </ThemedView>
          )}
        />
        <Controller
          control={control}
          name="company_name"
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập tên công ty"
              value={value}
              onChangeText={(v) => {
                onChange(v);
                search(v);
              }}
              onBlur={() => {
                onBlur();
                setTimeout(close, 150);
              }}
              error={errors.company_name?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="fullname"
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập họ và tên"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.fullname?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập số điện thoại"
              value={value}
              onChangeText={(v) => onChange(filterDigits(v))}
              onBlur={onBlur}
              keyboardType="phone-pad"
              error={errors.phone?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="agreed_privacy_policy"
          render={({ field: { value, onChange } }) => (
            <CustomCheckbox
              label={
                <ThemedText>
                  Tôi đồng ý với các điều khoản trong{" "}
                  <ThemedText style={{ color: "#007AFF", fontWeight: "600" }}>
                    Chính sách bảo vệ dữ liệu cá nhân
                  </ThemedText>
                </ThemedText>
              }
              value={value}
              onValueChange={onChange}
              error={errors.agreed_privacy_policy?.message}
            />
          )}
        />
        <CustomButton
          variant="primary"
          size="md"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
          onPress={handleSubmit(onSubmit)}
        >
          Đăng ký
        </CustomButton>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
  },
  subTitle: { textAlign: "center", marginBottom: 16 },
  row: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 },
  btnDisabled: { opacity: 0.6 },
  helperBox: {
    marginTop: 8,
    padding: 10,
    backgroundColor: "#f6faff",
    borderRadius: 8,
  },
  helperText: { color: "#3b82f6" },
  form: {
    gap: 12,
  },
});
