import {SafeAreaProvider} from "react-native-safe-area-context";
import {View, Text, SafeAreaView} from "react-native";
import Checker from "../components/checker";
import Goals from "../components/goals";

function Home() {

    return (
        <SafeAreaProvider>
            <SafeAreaView className="flex-1 bg-blue-200 pt-5 items-center space-y-5">
                <Text className="text-3xl pb-5 font-bold">2026</Text>
                <Checker/>
                <Goals/>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Home