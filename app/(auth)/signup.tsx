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

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { signup, isLoading } = useAuth();
  const router = useRouter();

  const handleSignup = async () => {
    // Clear previous errors
    setError("");

    if (!email || !password || !name) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    // Basic validation
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    try {
      await signup(email, password, name);
      router.replace("/(tabs)");
    } catch (err: any) {
      // Display the actual error message from auth context
      setError(err.message || "Đăng ký thất bại. Vui lòng thử lại.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={styles.headerText}>Sign up</Text>
      </View> */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require("@/assets/images/AuthenPage/CreateAccount.svg")}
            style={styles.illustration}
            contentFit="contain"
          />
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Image
            source={require("@/assets/images/AuthenPage/CreateAccountTitle.svg")}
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
              placeholder="Name"
              value={name}
              onChangeText={setName}
              placeholderTextColor={colors.textMuted}
              autoCapitalize="words"
            />
          </View>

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
            title="Đăng ký"
            onPress={handleSignup}
            loading={isLoading}
            style={styles.button}
          />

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
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={styles.link}>Sign in</Text>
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
    paddingTop: 60,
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
    width: 177,
    height: 91,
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
