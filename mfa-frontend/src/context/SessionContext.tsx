import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// --- 1. Définir un type pour l'utilisateur ---
// Remplacez cette interface par la structure réelle de vos données utilisateur.
interface UserData {
  message: string;
  email: string;
  username: string;
  isMfaActive: boolean;
}

type Data = Pick<UserData, "message">;

// --- 2. Définir le type pour la valeur du contexte ---
interface SessionContextType {
  isAuthenticated: boolean;
  user: UserData | null; // L'utilisateur peut être de type User ou null
  login: (userData: UserData) => void;
  logout: (data: Data) => void; // Logout n'a généralement pas besoin d'argument
  loading: boolean; // Indique si le contexte est en cours de chargement
}

// --- 3. Créer le contexte avec une valeur par défaut ---
// Fournir une valeur par défaut évite les erreurs si le hook est utilisé hors du Provider.
const SessionContext = createContext<SessionContextType>({
  isAuthenticated: false,
  user: null,
  login: () => {}, // Fonction vide par défaut
  logout: () => {}, // Fonction vide par défaut
  loading: true, // Par défaut, on considère que le contexte est en cours de chargement
});

// --- 4. Créer un hook personnalisé pour consommer le contexte ---
// Ce hook vérifie que le contexte est bien utilisé à l'intérieur du Provider.
export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error(
      "useSession doit être utilisé au sein d'un SessionProvider"
    );
  }
  return context;
};

// --- 5. Définir les props du Provider ---
interface SessionProviderProps {
  children: ReactNode;
}

// --- 6. Créer le Provider ---
export const SessionProvider = ({ children }: SessionProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà authentifié en consultant sessionStorage
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false); // Fin du chargement après la vérification
  }, []);

  const login = (userData: UserData) => {
    setUser(userData);
    setIsAuthenticated(true);
    sessionStorage.setItem("user", JSON.stringify(userData)); // Stocker les données utilisateur dans sessionStorage
  };

  // La fonction logout est simplifiée, elle n'a pas besoin de paramètre.
  const logout = (data: Data) => {
    if (data) {
      setUser(null);
      setIsAuthenticated(false);
      sessionStorage.removeItem("user"); // Supprimer les données utilisateur de sessionStorage
    }
  };

  const value = { isAuthenticated, user, login, logout, loading };

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
};
