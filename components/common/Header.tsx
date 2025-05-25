import { View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { PoppinsRegular, PoppinsSemiBold } from '../StyledText';
import { router } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Header() {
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
          <PoppinsSemiBold className="text-xl">Hello, John</PoppinsSemiBold>
          <PoppinsRegular>Welcome back,</PoppinsRegular>
        </View>
      </View>
      <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
        <AntDesign name="logout" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
}
