import {SafeAreaProvider} from "react-native-safe-area-context";
import {SafeAreaView, Text} from "react-native";

function Creative() {
    return (
        <SafeAreaProvider>
            <SafeAreaView className="items-center pt-5 bg-blue-200 flex-1">
                <Text>Creative</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Creative