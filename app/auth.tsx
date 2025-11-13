import { useAuth } from "@/lib/AuthProvider";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, useTheme } from 'react-native-paper';

export default function AuthScreen(){
    
    const [isSignedUp, setIsSignUp] = useState(true)
    const [email, setEmail] = useState<string>()
    const [password, setPassword] = useState<string>()
    const [error, setError] = useState<string | null>()
    const theme = useTheme()
    const {signIn, signUp} = useAuth()
    const router = useRouter()

    const handleAuth = async () => {
        if (!email || !password) return setError("Please fill in all the fields")
        if (password.length < 6) return setError("Password should be greater than 6 digits")

        let error;
        if (isSignedUp) error = await signUp(email, password)
        else error = await signIn(email, password)

        if (error) return setError(error)

        router.replace("/")
    }

    const handleSwitch = () => setIsSignUp(prev => !prev)

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View
                style={styles.content}
            >
                <Text
                    style={styles.title}
                >{isSignedUp ? "Create Account": "Welcome Back"}</Text>
                <TextInput 
                    onChangeText={setEmail}
                    label="Email"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                    mode="outlined"
                />
                <TextInput 
                    onChangeText={setPassword}
                    secureTextEntry
                    label="Password"
                    autoCapitalize="none"
                    mode="outlined"
                />
                {error && <Text style={{color: theme.colors.error}} >{error}</Text>}
                <Button onPress={handleAuth} mode="contained">{isSignedUp ? "Sign up": "Sign In"}</Button>
                <Button
                    style={styles.switchModeButton} 
                    onPress={handleSwitch}
                    mode="text">{isSignedUp ? "Already have an account? Sign in": "Go to sign up"}</Button>
            </View>
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: "center",
        gap: 10
    },
    title: {
        textAlign: "center",
        // fontStyle: "italic",
        fontWeight: "bold",
        fontSize: 30
    },
    switchModeButton: {
        marginTop: 20
    }
})