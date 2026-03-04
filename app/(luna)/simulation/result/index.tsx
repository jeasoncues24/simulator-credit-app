import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { calculateQuotas } from "../../../utils/calculateQuotas";
import CardResultCredit from "../../../components/CardResultCredit";
import ListQuotas from "../../../components/ListQuotas";

const ResultSimulationScreen = () => {
  const params = useLocalSearchParams<{ amount?: string }>();


  const interestRate = 0.2; // TASA 20% MENSUAL
  const parsedAmount = Number(params.amount ?? 0);


  // Calcular cuotas de acuerdo a meses
  const quotas = calculateQuotas(parsedAmount, interestRate);


  const handleCredit = (days: number, total: number) => {
    router.push(`/(luna)/credit/success?total=${total}&days=${days}&amount=${parsedAmount}`);
  }

  return (
    <View className="mt-4 mx-8">
      <View className="flex flex-row justify-between items-center">
        <View>
          <Text className="text-lg font-medium text-black">Monto</Text>
          <Text className="text-3xl text-primary font-light">S/ {parsedAmount}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="pencil-sharp" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View className="mt-8">
        <Text className="text-lg font-medium text-black mt-4">
          Elige una opción de plazo
        </Text>
        <Text className="text-md mt-2 text-gray-700 font-light">
          Considera que a mayor plazo, mayor será el interés
        </Text>
      </View>

      <CardResultCredit 
        typeCard="bg-green-50" 
        emoticon="🥳" 
        colorDescription="text-green-500"
        description={`¡Felicidades! Has sido preaprobado para un préstamo de S/ ${parsedAmount}`}
      />

      {/* Cuotas del credito */}
      <ListQuotas 
        quotas={quotas} 
        handleCredit={handleCredit} 
      />
    </View>
  );
};

export default ResultSimulationScreen;
