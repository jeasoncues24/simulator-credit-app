import { View, Text } from "react-native";
import React from "react";

interface Props {
  typeCard: string;
  emoticon: string;
  colorDescription: string;
  description: string;
}

const CardResultCredit = ({ typeCard, emoticon, colorDescription, description }: Props) => {
  return (
    <View
      className={`${typeCard} p-4 mt-8 flex flex-row items-center rounded-lg`}
    >
      <Text>{emoticon}</Text>
      <Text className={`${colorDescription} px-2`}>
        { description }
      </Text>
    </View>
  );
};

export default CardResultCredit;
