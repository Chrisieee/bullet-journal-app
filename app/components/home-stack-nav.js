import {createStackNavigator} from "@react-navigation/stack";
import Home from "../screens/home";
import CreateGoal from "../screens/details/create-goal";
import Title from "./title";

function HomeStack() {
    const Stack = createStackNavigator();

    return (
        <Stack.Navigator id="1">
            <Stack.Screen
                name="Home"
                component={Home}
                options={{
                    headerTitle: () => <Title title={"Home"}/>,
                    headerTitleAlign: 'center',
                }}
            />
            <Stack.Screen
                name="Goals create"
                component={CreateGoal}
                options={{
                    headerTitle: () => <Title title={"Goal create"}/>,
                    headerTitleAlign: 'center',
                }}
            />
        </Stack.Navigator>
    )
}

export default HomeStack