import { Button } from "@/components/Button";
import { colors } from "@/constants/colors";
import { useAuth } from "@/lib/authContext";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showResendEmail, setShowResendEmail] = useState(false);
  const { login, resendConfirmationEmail, isLoading } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    // Clear previous errors
    setError("");
    setShowResendEmail(false);

    if (!email || !password) {
      setError("Vui lòng nhập email và mật khẩu");
      return;
    }
    try {
      await login(email, password);
      router.replace("/(tabs)");
    } catch (err: any) {
      // Display the actual error message from auth context
      const errorMessage =
        err.message || "Đăng nhập thất bại. Vui lòng thử lại.";
      setError(errorMessage);

      // Show resend email button if email not confirmed
      if (
        errorMessage.includes("chưa được xác nhận") ||
        errorMessage.includes("not confirmed")
      ) {
        setShowResendEmail(true);
      }
    }
  };

  const handleResendEmail = async () => {
    try {
      await resendConfirmationEmail(email);
      setError("Đã gửi email xác nhận. Vui lòng kiểm tra hộp thư của bạn.");
      setShowResendEmail(false);
    } catch (err: any) {
      setError(
        err.message || "Không thể gửi email xác nhận. Vui lòng thử lại."
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={styles.headerText}>Login</Text>
      </View> */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require("@/assets/images/AuthenPage/WelcomBack.svg")}
            style={styles.illustration}
            contentFit="contain"
          />
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Image
            source={require("@/assets/images/AuthenPage/WelcomeBackTitle.svg")}
            style={styles.titleImage}
            contentFit="contain"
          />
        </View>

        {/* Form */}
        <View style={styles.form}>
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor={colors.textMuted}
            />
          </View>

          <Button
            title="Đăng nhập"
            onPress={handleLogin}
            loading={isLoading}
            style={styles.button}
          />

          {showResendEmail && (
            <TouchableOpacity
              onPress={handleResendEmail}
              style={styles.resendButton}
            >
              <Text style={styles.resendText}>Gửi lại email xác nhận</Text>
            </TouchableOpacity>
          )}

          {/* Separator */}
          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>or</Text>
            <View style={styles.separatorLine} />
          </View>

          {/* Social Login */}
          <View style={styles.socialContainer}>
            <View style={styles.socialButton} />
            <View style={styles.socialButton} />
            <View style={styles.socialButton} />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/(auth)/signup" asChild>
              <TouchableOpacity>
                <Text style={styles.link}>Sign up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.white,
  },
  scrollView: {
    flex: 1,
    paddingTop: 16,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
    gap: 8,
  },
  progressBar: {
    height: 3,
    borderRadius: 2,
    flex: 1,
    maxWidth: 60,
  },
  progressBarInactive: {
    backgroundColor: "#A8C5E0",
  },
  progressBarActive: {
    backgroundColor: colors.primary,
  },
  illustrationContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  illustration: {
    width: 204,
    height: 147,
  },
  titleContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  titleImage: {
    width: 218,
    height: 43,
  },
  form: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: colors.primary,
    minHeight: 50,
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
  resendButton: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  resendText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  error: {
    color: colors.destructive,
    textAlign: "center",
    marginBottom: 20,
    fontSize: 14,
    fontWeight: "500",
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  separatorText: {
    marginHorizontal: 12,
    fontSize: 14,
    color: colors.textMuted,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F5F5F5",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  link: {
    color: colors.textMuted,
    fontWeight: "600",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
