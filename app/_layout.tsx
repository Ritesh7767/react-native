import { AuthProvider, useAuth } from "@/lib/AuthProvider";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RouteGuard({children}: {children: React.ReactNode}){

  const {user} = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {

    if (segments.length as number == 0) return 
    const inAuthGroup = segments[0] === 'auth'

    if (!user && !inAuthGroup) router.replace("/auth")
    else if (user && inAuthGroup) router.replace("/")
  }, [user, segments])

  return <>{children}</>
}

export default function RootLayout() {
  return (

    <Stack>
      <Stack.Screen name="index" options={{headerShown: true}} />
    </Stack>
    // // <AuthProvider>
    // //   <RouteGuard>
    //     // <Stack>
    //       {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
    //       {/* <Stack.Screen name="auth" options={{ headerShown: false }} /> */}
    //     {/* </Stack>
    //   </RouteGuard>
    // </AuthProvider> */}
  );
}
