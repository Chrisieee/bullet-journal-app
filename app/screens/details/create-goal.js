import {SafeAreaProvider} from "react-native-safe-area-context";
import {Pressable, SafeAreaView, Text, TextInput} from "react-native";
import {useGoals} from "../../context/goals-context";

function CreateGoal() {
    const {addGoal, goalHandler} = useGoals()

    return (
        <SafeAreaProvider>
            <SafeAreaView className="items-center pt-5 bg-blue-200 flex-1">
                <TextInput className="p-5 border-black border m-2"
                           onChangeText={(text) => goalHandler({name: "goal", value: text})} value={goalHandler.goal}
                           placeholder={"Voer goal in..."}/>
                <Pressable onPress={() => addGoal()}><Text>Voeg toe</Text></Pressable>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default CreateGoal