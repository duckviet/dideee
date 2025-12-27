import { UserProfile } from "@/types";
import { supabase } from "@/utils/supabase";
import { User } from "@supabase/supabase-js";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  resendConfirmationEmail: (email: string) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          await loadUserProfile(session.user);
        }
      } catch (error) {
        console.error("Error checking session:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await loadUserProfile(session.user);
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loadUserProfile = async (authUser: User) => {
    try {
      // Try to get user profile from user_profiles table
      const { data: profile, error } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("id", authUser.id)
        .single();

      if (error && error.code !== "PGRST116") {
        // PGRST116 is "not found" error, which is OK for new users
        console.error("Error loading user profile:", error);
      }

      const userProfile: UserProfile = {
        id: authUser.id,
        email: authUser.email,
        full_name:
          profile?.full_name || authUser.user_metadata?.full_name || "",
        phone: profile?.phone || "",
        avatar_url:
          profile?.avatar_url || authUser.user_metadata?.avatar_url || "",
      };

      setUser(userProfile);

      // If profile doesn't exist, create one
      if (!profile) {
        await supabase.from("user_profiles").insert({
          id: authUser.id,
          email: authUser.email,
          full_name: authUser.user_metadata?.full_name || "",
        });
      }
    } catch (error) {
      console.error("Error loading user profile:", error);
      // Fallback to basic user info
      setUser({
        id: authUser.id,
        email: authUser.email,
        full_name: authUser.user_metadata?.full_name || "",
      });
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Trim email
      const trimmedEmail = email.trim().toLowerCase();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        // Handle specific Supabase errors
        if (error.message.includes("Email not confirmed")) {
          throw new Error(
            "Email chưa được xác nhận. Vui lòng kiểm tra email và click vào link xác nhận, hoặc yêu cầu gửi lại email xác nhận."
          );
        }
        if (
          error.message.includes("Invalid login credentials") ||
          error.message.includes("invalid")
        ) {
          throw new Error(
            "Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại."
          );
        }
        throw error;
      }

      if (data.user) {
        await loadUserProfile(data.user);
      }
    } catch (error: any) {
      console.error("Login error:", error);
      const errorMessage =
        error.message || "Đăng nhập thất bại. Vui lòng thử lại.";
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    try {
      // Trim and validate email
      const trimmedEmail = email.trim().toLowerCase();

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        throw new Error(
          "Email không hợp lệ. Vui lòng nhập đúng định dạng email."
        );
      }

      // Validate password length
      if (password.length < 6) {
        throw new Error("Mật khẩu phải có ít nhất 6 ký tự.");
      }

      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        // Handle specific Supabase errors
        if (
          error.message.includes("already registered") ||
          error.message.includes("already exists")
        ) {
          throw new Error(
            "Email này đã được sử dụng. Vui lòng đăng nhập hoặc sử dụng email khác."
          );
        }
        if (error.message.includes("invalid")) {
          throw new Error("Email không hợp lệ. Vui lòng kiểm tra lại.");
        }
        throw error;
      }

      if (data.user) {
        // Create user profile
        await supabase.from("user_profiles").insert({
          id: data.user.id,
          email: data.user.email,
          full_name: name.trim(),
        });

        await loadUserProfile(data.user);
      }
    } catch (error: any) {
      console.error("Signup error:", error);
      // Return user-friendly error message
      const errorMessage =
        error.message || "Đăng ký thất bại. Vui lòng thử lại.";
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const resendConfirmationEmail = async (email: string) => {
    setIsLoading(true);
    try {
      const trimmedEmail = email.trim().toLowerCase();
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: trimmedEmail,
      });

      if (error) {
        if (error.message.includes("already confirmed")) {
          throw new Error("Email này đã được xác nhận rồi.");
        }
        throw error;
      }
    } catch (error: any) {
      console.error("Resend confirmation error:", error);
      throw new Error(
        error.message || "Không thể gửi email xác nhận. Vui lòng thử lại."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } catch (error: any) {
      console.error("Logout error:", error);
      throw new Error(error.message || "Đăng xuất thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        signup,
        logout,
        resendConfirmationEmail,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
