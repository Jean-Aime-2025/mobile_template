import AuthForm from "@/components/common/AuthForm";
import { auth } from "@/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Alert, View } from "react-native";

export default function Login () {
  const router = useRouter();

  const handleSubmit = async (data: AuthFormData) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      router.replace("/(tabs)"); 
    } catch (error: any) {
      Alert.alert("Login Error", error.message);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <AuthForm type="login" onSubmit={handleSubmit} title="Login" />
    </View>
  );
};
