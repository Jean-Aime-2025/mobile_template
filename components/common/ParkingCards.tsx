import { View } from 'react-native';
import React from 'react';
import { PoppinsRegular, PoppinsSemiBold } from '../StyledText';
import Feather from '@expo/vector-icons/Feather';

export default function ParkingCards({ name,location,district,slots }: { name: string; location: string; district: string; slots: number }) {
  return (
    <View className="bg-gray-100 p-4 rounded-lg shadow mb-2">
      <PoppinsSemiBold className="text-lg mb-1">{name}</PoppinsSemiBold>
      <PoppinsRegular className="text-sm text-gray-600">
        {location}, {district}
      </PoppinsRegular>
      <View className="flex-row items-center justify-between mt-2">
        <PoppinsRegular className="text-sm text-gray-500">
          Slots:{' '}
          <PoppinsSemiBold className="text-black">{slots}</PoppinsSemiBold>
        </PoppinsRegular>
        <Feather name="map-pin" size={20} color="#4A3780" />
      </View>
    </View>
  );
}
