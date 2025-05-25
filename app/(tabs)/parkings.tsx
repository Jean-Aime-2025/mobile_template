import {
  FlatList,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  Text,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PoppinsSemiBold } from '@/components/StyledText';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import ParkingCards from '@/components/common/ParkingCards';


const parkings = [
  {
    id: 1,
    name: 'Central Park Lot',
    location: 'Main Street 101',
    district: 'Kigali City',
    slots: 50,
  },
  {
    id: 2,
    name: 'Downtown Garage',
    location: '2nd Avenue & Market',
    district: 'Gasabo',
    slots: 120,
  },
  {
    id: 3,
    name: 'Rwanda Heights Parking',
    location: 'KN 4 Ave',
    district: 'Kicukiro',
    slots: 75,
  },
  {
    id: 4,
    name: 'Kigali Convention Center Lot',
    location: 'KG 2 Rd',
    district: 'Remera',
    slots: 60,
  },
  {
    id: 5,
    name: 'Nyamirambo Stadium Parking',
    location: 'Nyamirambo Rd',
    district: 'Nyarugenge',
    slots: 90,
  },
  {
    id: 6,
    name: 'Kimironko Market Lot',
    location: 'Kimironko Ave',
    district: 'Gasabo',
    slots: 40,
  },
];


export default function Parkings() {
  const [modalVisible, setModalVisible] = useState(false);
  const [newParking, setNewParking] = useState({
    name: '',
    location: '',
    district: '',
    slots: '',
  });

  const handleAddParking = () => {
    console.log('Adding parking:', newParking);
    setModalVisible(false);
    // Here you can add logic to update the list (e.g., via useState or API)
    setNewParking({ name: '', location: '', district: '', slots: '' });
  };

  return (
    <SafeAreaView className="bg-background flex-1">
      <View className="px-4 py-4 flex-1 flex-col gap-5">
        <PoppinsSemiBold className="text-xl">Parkings</PoppinsSemiBold>

        <View
          className="flex flex-row items-center gap-2 bg-gray-200 rounded-full"
          style={{ paddingHorizontal: 15, paddingVertical: 10 }}
        >
          <Feather name="search" size={24} color="black" />
          <TextInput
            placeholder="Search parking..."
            className="flex-1"
            style={{ fontFamily: 'Poppins-Regular' }}
          />
        </View>

        <FlatList
          data={parkings}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <ParkingCards
              name={item.name}
              location={item.location}
              district={item.district}
              slots={item.slots}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />

        {/* Floating Add Button */}
        <TouchableOpacity
          className="bg-primary p-4 rounded-full shadow-lg"
          style={{ elevation: 5, position: 'absolute', bottom: 20, right: 20 }}
          onPress={() => setModalVisible(true)}
        >
          <Entypo name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Add Parking Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-xl w-[90%] p-5">
            <PoppinsSemiBold className="text-lg mb-4 text-center">
              Add New Parking
            </PoppinsSemiBold>

            <TextInput
              placeholder="Name"
              value={newParking.name}
              onChangeText={(text) => setNewParking({ ...newParking, name: text })}
              className="border border-gray-300 rounded p-2 mb-2"
            />
            <TextInput
              placeholder="Location"
              value={newParking.location}
              onChangeText={(text) => setNewParking({ ...newParking, location: text })}
              className="border border-gray-300 rounded p-2 mb-2"
            />
            <TextInput
              placeholder="District"
              value={newParking.district}
              onChangeText={(text) => setNewParking({ ...newParking, district: text })}
              className="border border-gray-300 rounded p-2 mb-2"
            />
            <TextInput
              placeholder="Slots"
              value={newParking.slots}
              keyboardType="numeric"
              onChangeText={(text) => setNewParking({ ...newParking, slots: text })}
              className="border border-gray-300 rounded p-2 mb-4"
            />

            <View className="flex-row justify-between">
              <Pressable
                onPress={() => setModalVisible(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                <Text>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleAddParking}
                className="px-4 py-2 bg-primary rounded"
              >
                <Text className="text-white">Add</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
