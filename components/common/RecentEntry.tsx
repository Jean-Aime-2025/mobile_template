import { View } from 'react-native';
import React from 'react';
import { PoppinsRegular, PoppinsSemiBold } from '@/components/StyledText';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

interface RecentEntryProps {
  plate: string;
  entryTime: string;
  exitTime?: string;
}

export default function RecentEntry({
  plate,
  entryTime,
  exitTime,
}: RecentEntryProps) {
  return (
    <View className="rounded-xl bg-gray-100 shadow border border-gray-300 p-4 mb-2 flex flex-row items-center justify-between">
      <View className="flex flex-row items-center gap-4">
        <FontAwesome5 name="car-alt" size={30} color="black" />
        <View>
          <PoppinsSemiBold className="text-base">{plate}</PoppinsSemiBold>
          <View className="flex flex-row items-center gap-4">
            <PoppinsRegular className="text-lg mt-1 text-gray-600">
              {entryTime} {exitTime ? '-' + ' ' + exitTime : ''}
            </PoppinsRegular>
          </View>
        </View>
      </View>
      <View
        className="py-1.5 rounded-xl"
        style={{
          backgroundColor: exitTime ? '#f87171' : '#34d399',
          paddingHorizontal: 7,
        }}
      >
        <PoppinsRegular className="text-sm text-white">
          {exitTime ? 'Exited' : 'Entered'}
        </PoppinsRegular>
      </View>
    </View>
  );
}
