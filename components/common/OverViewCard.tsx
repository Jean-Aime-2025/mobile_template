import { View } from 'react-native';
import React from 'react';
import { PoppinsRegular, PoppinsSemiBold } from '../StyledText';

const OverViewCard = ({ title, value }: { title: string; value: string }) => {
  return (
    <View className="bg-primary rounded-2xl p-4 w-[48%] flex-col gap-7">
      <PoppinsSemiBold className="text-base text-gray-800 dark:text-white">
        {title}
      </PoppinsSemiBold>
      <PoppinsRegular
        className="text-2xl text-white/80 font-semibold mt-1"
        numberOfLines={1}
      >
        {value}
      </PoppinsRegular>
    </View>
  );
};

export default OverViewCard;
