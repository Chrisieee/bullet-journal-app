import {SafeAreaProvider} from "react-native-safe-area-context";
import {SafeAreaView, Text} from "react-native";

function Business() {
    return (
        <SafeAreaProvider>
            <SafeAreaView className="items-center pt-5 bg-blue-200 flex-1">
                <Text>Business</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Business