import {SafeAreaProvider} from "react-native-safe-area-context";
import {View, Text} from "react-native";
import Checker from "./components/checker";

function Home() {

    return (
        <SafeAreaProvider>
            <View className="flex-1 bg-blue-200 items-center">
                <Text className="text-3xl py-5 font-bold">Home</Text>
                <Checker/>
            </View>
        </SafeAreaProvider>
    )
}

export default Home