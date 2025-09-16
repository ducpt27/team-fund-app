import CustomButton from "@/components/CustomButton";
import CustomTextInput from "@/components/CustomTextInput";
import { LinkText } from "@/components/LinkText";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet } from "react-native";
import { z } from "zod";

const schema = z.object({
  email: z.email("Email không hợp lệ"),
  password: z.string(),
});

type FormValues = z.infer<typeof schema>;

export default function LoginScreen() {
  const { signIn } = useAuth();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await signIn(values);
      router.replace("/(tabs)/overview");
    } catch (e) {}
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Đăng nhập</ThemedText>
      <ThemedText style={styles.subTitle}>
        Chưa có có tài khoản?{" "}
        <LinkText onPress={() => router.replace("/(auth)/register")}>
          Đăng ký
        </LinkText>
      </ThemedText>
      <ThemedView style={styles.form}>
        <Controller
          control={control}
          name="email"
          defaultValue=""
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          defaultValue=""
          render={({ field: { value, onChange, onBlur } }) => (
            <CustomTextInput
              placeholder="Nhập mật khẩu"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              error={errors.password?.message}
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
          Đăng nhập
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
    marginBottom: 12,
    textAlign: "center",
  },
  subTitle: { textAlign: "center", marginBottom: 16 },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  btnDisabled: { opacity: 0.6 },
  form: {
    gap: 12,
  },
});
