import { View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  PoppinsSemiBold,
  PoppinsRegular,
  PoppinsMedium,
} from '@/components/StyledText';
import { useTodos } from '@/hooks/useTodo';

export default function Actions() {
  const [activeTab, setActiveTab] = useState<'enter' | 'exit'>('enter');
  const { todos } = useTodos();

  // console.log(todos)

  return (
    <SafeAreaView className="bg-background flex-1">
      <View className="px-4 py-4 flex-1 flex-col gap-5">
        <PoppinsSemiBold className="text-xl">Actions</PoppinsSemiBold>

        {/* Tabs */}
        <View className="flex-row bg-gray-200 p-1 rounded-full">
          <TouchableOpacity
            className={`flex-1 items-center rounded-full ${
              activeTab === 'enter' ? 'bg-primary' : ''
            }`}
            onPress={() => setActiveTab('enter')}
            style={{ paddingVertical: 10 }}
          >
            <PoppinsMedium
              className={`text-sm ${
                activeTab === 'enter' ? 'text-white' : 'text-black'
              }`}
            >
              Enter Car
            </PoppinsMedium>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 items-center rounded-full ${
              activeTab === 'exit' ? 'bg-primary' : ''
            }`}
            onPress={() => setActiveTab('exit')}
            style={{ paddingVertical: 10 }}
          >
            <PoppinsMedium
              className={`text-sm ${
                activeTab === 'exit' ? 'text-white' : 'text-black'
              }`}
            >
              Exit Car
            </PoppinsMedium>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <View className="mt-4">
          {activeTab === 'enter' ? (
            <PoppinsRegular>
              Form or content for entering a car goes here.
            </PoppinsRegular>
          ) : (
            <PoppinsRegular>
              Form or content for exiting a car goes here.
            </PoppinsRegular>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
