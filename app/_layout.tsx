import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import '../assets/global.css';

const RootLayout = () => {

    return (
        <View className="flex-1 bg-neutral-950">
            <StatusBar style="light" />
            <Slot />
        </View>
    )
}

export default RootLayout
