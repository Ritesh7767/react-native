import { createContext, useContext, useEffect, useState } from "react"
import { ID, Models } from "react-native-appwrite"
import { account } from "./appwrite";

type AuthContextType = {
    user: Models.User<Models.Preferences> | null;
    signUp: (email: string, password: string) => Promise<string | null>;
    signIn: (email: string, password: string) => Promise<string | null>;
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({children}: {children: React.ReactNode}) => {

    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null)

    const getUser = async () => {
        try {
            const session = await account.get()
            setUser(session)
        } catch (error) {
            setUser(null)
        }
    }

    useEffect(() => {
        getUser()
    }, [])

    const signUp = async (email: string, password: string) => {
        try {
            await account.create(ID.unique(), email, password)
            await signIn(email, password)
            return null
        } catch (error) {
            if (error instanceof Error) return error.message
            else return "Something went wrong"
        }
    }
    
    const signIn = async (email: string, password: string) => {
        try {
            await account.createEmailPasswordSession(email, password)
            const session = await account.get()
            setUser(session)
            return null   
        } catch (error) {
            if (error instanceof Error) return error.message
            else return "Something went wrong"
        }
    }
 
    const signOut = async () => {
        await account.deleteSession("current")
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user, signUp, signIn, signOut}}>
          {children}
        </AuthContext.Provider>
    ) 
}

export const useAuth = () => {
    const obj = useContext(AuthContext)
    if (!obj) throw new Error("Auth Context must be used under wrapper component")

    const {user, signIn, signUp, signOut} = obj

    return {user, signUp, signIn, signOut}
}