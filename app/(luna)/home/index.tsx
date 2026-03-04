import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'

const HomeScreen = () => {
  return (
    <SafeAreaView>
        <View className='mx-4'>
            <Link href='/(luna)/simulation'>
                <Text>Simulación de créditos</Text>
            </Link>
        </View>
    </SafeAreaView>
  )
}

export default HomeScreen