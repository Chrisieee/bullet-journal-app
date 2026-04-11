import {View, Text, FlatList, Pressable} from "react-native";
import {useGoals} from "../context/goals-context";
import Feather from "@expo/vector-icons/Feather";
import {Entypo, MaterialIcons} from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import {useNavigation} from "@react-navigation/native";

function Goals() {
    const {goals, checkGoal, deleteGoal} = useGoals()
    const navigation = useNavigation()

    return (
        <View className="w-[85%] bg-blue-400 px-5 py-3 rounded-3xl mt-10 flex-1 mb-5">
            <Text className="text-center text-2xl font-semibold ">Goals:</Text>
            {goals !== [] ?
                <FlatList className="h-[75%]" data={goals} keyExtractor={(item) => item.id} renderItem={({item}) =>
                    <View className="flex-row justify-between items-center gap-1">
                        <Pressable onPress={() => checkGoal(item.id, !item.done)}
                                   className="flex-row gap-2 flex-1 items-center">
                            <Feather name={item.done ? "check-square" : "square"} size={24} color="black"/>
                            <Text className="text-xl flex-wrap ">{item.goal}</Text>
                        </Pressable>
                        <MaterialIcons onPress={() => deleteGoal(item.id)} name="delete-outline" size={24}
                                       color="black"/>
                    </View>
                }/> : null}
            <Pressable onPress={() => navigation.navigate("HomeStack", {screen: "Goals create"})}
                       className="bg-blue-600 p-2 rounded-xl flex-row justify-center items-center gap-2">
                <AntDesign name="plus" size={15} color="white"/>
                <Text className="text-center text-white text-lg">Voeg toe</Text>
            </Pressable>
        </View>
    )
}

export default Goals