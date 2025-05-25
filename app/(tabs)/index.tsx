import { View, FlatList } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PoppinsSemiBold } from '@/components/StyledText';
import OverViewCard from '@/components/common/OverViewCard';
import RecentEntry from '@/components/common/RecentEntry';
import Header from '@/components/common/Header';

const recentData = [
  { plate: 'RAD123A', entryTime: '10:00 AM', exitTime: '11:30 AM' },
  { plate: 'RAE456B', entryTime: '09:15 AM' },
  { plate: 'RAB789C', entryTime: '08:45 AM', exitTime: '09:45 AM' },
];

export default function Home() {
  return (
    <SafeAreaView className="bg-background flex-1">
      <View className="px-4 py-4 flex-1 flex-col gap-7">
        {/* Header */}
        <Header/>

        {/* Overview */}
        <View>
          <PoppinsSemiBold className="text-xl mb-2">Overview</PoppinsSemiBold>
          <View className="flex-row flex-wrap justify-between gap-y-4">
            <OverViewCard title="Parkings" value="10" />
            <OverViewCard title="Number of slots" value="20" />
            <OverViewCard title="Entered cars" value="7" />
            <OverViewCard title="Outgoing cars" value="7" />
          </View>
        </View>

        {/* Recent List */}
        <View className="flex-1">
          <PoppinsSemiBold className="text-xl mb-2">Recent</PoppinsSemiBold>
          <FlatList
            data={recentData}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <RecentEntry
                plate={item.plate}
                entryTime={item.entryTime}
                exitTime={item.exitTime}
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
