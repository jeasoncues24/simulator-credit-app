import { View, Text, SafeAreaView, Pressable, Image, TouchableOpacity, Share } from "react-native";
import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

const CreditSuccessScreen = () => {
  const { total, days, amount } = useLocalSearchParams();

  const shareBilling = async () => {
    try {
        const shareOptions = {
            title: "Detalle de mi crédito",
            message: `He solicitado un crédito de S/ ${amount} a pagar en ${days} días, con un total de S/ ${total}.`
        };

        await Share.share(shareOptions);  
    } catch ( error: any ) {
        console.log({ error })
    }
  }

  const handleHome = () => {
    router.push("/(luna)/home/index");
  }

  return (
    <SafeAreaView className="flex-1 bg-primary">
      <View className="items-center pb-10 bg-white">
        <View className="flex flex-row justify-between items-center w-full px-4">
            <TouchableOpacity className="z-10 bg-transparent p-4 rounded-full -ml-2" onPress={shareBilling}>
                <Ionicons name="share-social-outline" size={24} color="black" />
            </TouchableOpacity>

            <TouchableOpacity className="z-10 bg-transparent p-4 rounded-full -mr-2" onPress={handleHome}>
                <Ionicons name="close" size={24} color="black" />
            </TouchableOpacity>
        </View>
        <Image
          source={require("../../../../assets/logocajapaita.png")}
          style={{ width: 180, height: 60 }}
        />
      </View>

      <View className="flex-1 bg-white">
        <View className="flex-1 bg-primary rounded-t-[48px] px-4 pt-8 items-center">
          <View className="absolute -top-7 self-center w-14 h-14 rounded-full bg-primary border-4 border-white items-center justify-center z-10">
            <Text className="text-white text-2xl font-bold">✓</Text>
          </View>

          <View className="bg-white p-8 rounded-lg w-96 h-auto mt-14">
            <View className="justify-center items-center">
              <Text className="text-4xl text-green-500">🎉</Text>
              <Text className="text-3xl font-bold text-green-500 mt-4">
                S/ {amount}.00
              </Text>
              <Text className="text-md text-gray-500 mt-4 text-center">
                Has solicitado tu crédito exitosamente. Nos pondremos en
                contacto contigo para los siguientes pasos.
              </Text>
            </View>

            <View className="mt-8">
              <Text className="font-semibold text-gray-500">
                Datos de la transacción
              </Text>
              <View className="mt-4 border border-gray-200 rounded-lg p-4 flex flex-row justify-between">
                <View>
                  <Text className="text-sm text-gray-500">Monto</Text>
                  <Text className="text-lg font-medium text-black">
                    S/ {amount}.00
                  </Text>
                </View>
                <View>
                  <Text className="text-sm text-gray-500">Plazo</Text>
                  <Text className="text-lg font-medium text-black">
                    {days} días
                  </Text>
                </View>
                <View>
                  <Text className="text-sm text-gray-500">Total a pagar</Text>
                  <Text className="text-lg font-medium text-black">
                    S/ {total}.00
                  </Text>
                </View>
              </View>

              <View className="mt-2 border-t border-gray-100">
                <Text className="text-sm text-gray-400 mt-2">
                  * El monto y plazo final serán confirmados por nuestro equipo.
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            className="px-6 py-3 rounded-full mt-8"
            onPress={handleHome}
          >
            <Text className="text-white text-lg font-medium">
              Volver al inicio
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreditSuccessScreen;
