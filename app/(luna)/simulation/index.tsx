import { View, Text, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import CustomModal from "../../components/CustomModal";

const SimulationScreen = () => {
  const [valueSolicitar, setValueSolicitar] = useState<number>(0);
  const symbolCurrency: string = "S/";

  const handleInputChange = (value: string) => {
    const sanitized = value.replace(",", ".");
    const numValue = Number(sanitized);

    if (isNaN(numValue)) return;

    setValueSolicitar(numValue);
  };

  const simulationCredit = () => {
    if ( valueSolicitar <= 0 ) return CustomModal({ title: "Monto inválido", description: "Por favor, ingresa un monto válido para simular el crédito." });

    router.push(`/(luna)/simulation/result?amount=${valueSolicitar}`);
  }

  return (
    <SafeAreaView>
      <View className="mx-8">
        <Text className="text-xl font-medium text-black">
          ¿Cuánto deseas solicitar?
        </Text>
        <Text className="text-md text-gray-700 font-light mt-2">
          Ingresa el monto que deseas solicitar para tu préstamo.
        </Text>

        <Text className="text-xl text-black font-medium mt-12">
          Moneda y monto
        </Text>

        <View className="mt-4">
          <View
            className="flex-row items-center" 
            style={{ height: 80 }}
          >
            <Text
              className={`text-5xl font-light ${valueSolicitar <= 0 ? "text-gray-400" : "text-primary"}`}
              style={{ lineHeight: 60 }}
            >
              {symbolCurrency}{" "}
            </Text>
            <TextInput
              placeholder="0.00"
              keyboardType="decimal-pad"
              value={valueSolicitar > 0 ? valueSolicitar.toString() : ""}
              onChangeText={handleInputChange}
              className={`text-5xl font-light ${valueSolicitar <= 0 ? "text-gray-400" : "text-primary"}`}
              style={{
                flex: 1,
                height: 80,
                padding: 0,
                margin: 0,
                lineHeight: 50, 
                includeFontPadding: false, 
                textAlignVertical: "center",
              }}
            />
          </View>
        </View>

        <Pressable
          onPress={simulationCredit}
          className="flex flex-row items-center justify-center mt-32"
        >
          <Text className="text-center text-md font-semibold text-white bg-primary py-3 rounded-full mt-16 h-12 w-72">
            Simular
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SimulationScreen;
