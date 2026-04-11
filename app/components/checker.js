import {Text, View} from "react-native";
import {Checked} from "./checked";

function Checker() {
    return (
        <View className="w-[85%] bg-blue-400 px-5 py-3 rounded-3xl">
            <Text className="text-center text-2xl font-semibold ">Dagelijkse login:</Text>
            <View className="flex-row justify-between mt-3">
                {[...Array(7).keys()].map(key => <Checked key={key}/>)}
            </View>
        </View>
    )
}

export default Checker