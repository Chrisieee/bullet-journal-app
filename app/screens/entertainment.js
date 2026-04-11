import {SafeAreaProvider} from "react-native-safe-area-context";
import {SafeAreaView, Text} from "react-native";

function Entertainment() {
    return (
        <SafeAreaProvider>
            <SafeAreaView className="items-center pt-5 bg-blue-200 flex-1">
                <Text>Entertainment</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Entertainment