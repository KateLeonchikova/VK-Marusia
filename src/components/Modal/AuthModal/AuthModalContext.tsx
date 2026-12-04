import {
  createContext,
  useCallback,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import Api from "../../../api/api";
import { UnauthorizedError } from "../../../api/auth/fetchUser";
import { queryClient } from "../../../api/queryClient";

interface AuthModalContextType {
  isVisible: boolean;
  showModal: () => void;
  hideModal: () => void;
  userName: string | null;
  setUserName: (name: string | null, expirationTime?: number) => void;
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(
  undefined
);

export const AuthModalProvider = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [userName, setUserNameState] = useState<string | null>(null);

  const setUserName = useCallback(
    (name: string | null, expirationTime?: number) => {
      setUserNameState(name);
      if (name) {
        localStorage.setItem("userName", name);
        if (expirationTime) {
          localStorage.setItem("sessionExpiration", expirationTime.toString());
        }
      } else {
        localStorage.removeItem("userName");
        localStorage.removeItem("sessionExpiration");
      }
    },
    []
  );

  const showModal = useCallback(() => setIsVisible(true), []);
  const hideModal = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    const storedUserName = localStorage.getItem("userName");
    const sessionExpiration = localStorage.getItem("sessionExpiration");

    if (
      !storedUserName ||
      !sessionExpiration ||
      Date.now() >= Number(sessionExpiration)
    ) {
      if (storedUserName || sessionExpiration) setUserName(null);
      return;
    }

    setUserNameState(storedUserName);

    let cancelled = false;

    queryClient
      .fetchQuery({
        queryKey: ["user"],
        queryFn: () => Api.fetchUser(),
        retry: false,
      })
      .then((user) => {
        if (!cancelled) setUserName(user.name, Number(sessionExpiration));
      })
      .catch((error) => {
        if (!cancelled && error instanceof UnauthorizedError) {
          setUserName(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [setUserName]);

  return (
    <AuthModalContext.Provider
      value={{
        isVisible,
        showModal,
        hideModal,
        userName,
        setUserName,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
};

export const useAuthModal = (): AuthModalContextType => {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return context;
};
