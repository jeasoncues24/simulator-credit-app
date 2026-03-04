import { Stack } from "expo-router";
import { View } from "react-native";


const StacksLayout = () => {
    return (
        <Stack
            screenOptions={{
                // headerShown: false, => esto sirve para ocultar el tab de navegacion superior
                headerShadowVisible: false,
                contentStyle: {
                backgroundColor: "white",
                },
            }}
        >
            <Stack.Screen
                name="home/index"
                options={{
                    title: "",
                    animation: "fade_from_bottom"
                }}
            />
            <Stack.Screen
                name="simulation/index"
                options={{
                    title: "Simulación de créditos",
                    animation: "ios_from_right"
                }}
            />

            <Stack.Screen
                name="simulation/result/index"
                options={{
                    title: "Simulación de créditos",
                    animation: "ios_from_right"
                }}
            />

            <Stack.Screen 
                name="credit/success/index"
                options={{
                    title: "",
                    animation: "ios_from_right",
                    headerBackground: () => (
                        <View className="bg-white h-full" />
                    ),
                    headerTitleStyle: {
                        color: "white"
                    },
                    headerBackVisible: false,
                }}
            />


        </Stack>
    )
}


export default StacksLayout;