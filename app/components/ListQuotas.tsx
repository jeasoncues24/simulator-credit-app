import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'

interface Props {
    quotas: any[];
    handleCredit: (days: number, total: number) => void;
}

const ListQuotas = ( { quotas, handleCredit }: Props ) => {
  return (
        <View>
            <View className="mt-8 flex flex-row justify-between items-center">
                <Text className="text-gray-500">Núm. de días</Text>
                <Text className="text-gray-500">Total a pagar</Text>
            </View>

            <FlatList
                data={quotas}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        onPress={ () => handleCredit(item.days, item.total) }
                    >
                        <View className="flex flex-row justify-between items-center mt-4 border-b border-gray-200 pb-2">
                            <View>
                                <Text className="text-lg font-medium text-black">
                                    {item.days} días
                                </Text>
                                <Text className="text-gray-500 font-light">Fecha de pago</Text>
                            </View>
                            <Text className="text-lg font-medium text-black">
                                S/ {item.total.toFixed(2)}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
  )
}

export default ListQuotas