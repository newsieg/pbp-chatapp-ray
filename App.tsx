// App.tsx

import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ChatScreen from "./screens/ChatScreen";

import { auth, onAuthStateChanged, db, doc, getDoc } from "./firebase";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Chat: { username: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [ready, setReady] = useState(false);
  const [userSession, setUserSession] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);

        const username = snap.exists() ? snap.data().username : "";

        const data = { username };
        await AsyncStorage.setItem("user", JSON.stringify(data));
        setUserSession(data);
      } else {
        await AsyncStorage.removeItem("user");
        setUserSession(null);
      }
      setReady(true);
    });

    return () => unsub();
  }, []);

  if (!ready) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {userSession ? (
          <Stack.Screen 
            name="Chat" 
            component={ChatScreen}
            initialParams={{ username: userSession.username }}
          />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
