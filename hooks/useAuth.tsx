import { setOnUnauthorized, STORAGE_KEYS } from "@/common/axiosInstance";
import UserService from "@/services/UserService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type JwtPayload = {
  userid: string;
  username: string;
  fullname: string;
  organizationid: string;
  organizationname: string;
  typeinitstate: string;
  typecicular: string;
  role: string;
  [key: string]: any;
};

type AuthState = {
  user: JwtPayload | null | undefined;
  accessToken: string | null;
  isBootstrapping: boolean;
};

type AuthContextType = AuthState & {
  signIn: (data: any) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    accessToken: null,
    isBootstrapping: true,
  });

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.accessToken);
        if (token) {
          const decoded = jwtDecode<JwtPayload>(token);
          console.log("d", decoded, token);
          setState((s) => ({
            ...s,
            accessToken: token,
            user: decoded,
          }));
        }
      } catch (err) {
        console.error("Bootstrap auth error", err);
      } finally {
        setState((s) => ({ ...s, isBootstrapping: false }));
      }
    };
    bootstrap();
  }, []);

  useEffect(() => {
    setOnUnauthorized(() => signOut);
    return () => setOnUnauthorized(null);
  }, []);

  const signIn = async (payload: any) => {
    try {
      const res = (await UserService.login(payload))?.data?.result;

      const accessToken = res?.access_token ?? null;
      const refreshToken = res?.refresh_token?.token ?? null;
      const user = null;

      if (!accessToken) {
        throw new Error("Không nhận được access_token từ server");
      }

      await AsyncStorage.setItem(STORAGE_KEYS.accessToken, String(accessToken));
      if (refreshToken) {
        await AsyncStorage.setItem(
          STORAGE_KEYS.refreshToken,
          String(refreshToken)
        );
      } else {
        await AsyncStorage.removeItem(STORAGE_KEYS.refreshToken);
      }

      setState({
        accessToken,
        user,
        isBootstrapping: false,
      });
    } catch (err: any) {}
  };

  const signOut = async () => {
    try {
      // await UserService.logout();
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.accessToken,
        STORAGE_KEYS.refreshToken,
      ]);
    } catch (err) {
      console.error("SignOut AsyncStorage error", err);
    } finally {
      setState({ user: null, accessToken: null, isBootstrapping: false });
    }
  };

  const value = useMemo<AuthContextType>(
    () => ({ ...state, signIn, signOut }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
