import AuthForm from "@/components/common/AuthForm";
import { auth } from "@/firebase/firebaseConfig";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Alert, View } from "react-native";

export default function Register () {
  const router = useRouter();

  const handleSubmit = async (data: AuthFormData) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Registration Error", error.message);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <AuthForm type="register" onSubmit={handleSubmit} title="Register" />
    </View>
  );
};

