import { useAuth } from '@/context/AuthContext';
import { auth } from '@/firebase/firebaseConfig';
import AntDesign from '@expo/vector-icons/AntDesign';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { PoppinsRegular, PoppinsSemiBold } from '../StyledText';


export default function Header() {
const { user } = useAuth();

return (
  <View className="flex-row items-center justify-between">
    <View className="flex flex-row gap-2 items-center">
      <Image
        source={require('../../assets/images/profile.png')}
        style={{ width: 40, height: 40 }}
        resizeMode="contain"
        className="rounded-full border border-gray-300 dark:border-gray-600"
      />
      <View className="flex flex-col">
        <PoppinsSemiBold className="text-xl">
          Hello, {user?.email?.split("@")[0]}
        </PoppinsSemiBold>
        <PoppinsRegular>Welcome back,</PoppinsRegular>
      </View>
    </View>
    <TouchableOpacity
      onPress={async () => {
        await signOut(auth);
        router.replace("/(auth)/login");
      }}
    >
      <AntDesign name="logout" size={24} color="black" />
    </TouchableOpacity>
  </View>
);
}
