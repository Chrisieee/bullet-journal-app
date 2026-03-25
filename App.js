import "./global.css"
import {NavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";

import Home from "./app/home.js";
import MyTitle from "./app/components/title";

export default function App() {
    const Stack = createStackNavigator();

    return (
        <NavigationContainer>
            <Stack.Navigator id="1">
                <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{headerTitle: () => <MyTitle/>, headerTitleAlign: 'center',}}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}