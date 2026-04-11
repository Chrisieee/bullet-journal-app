import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import AntDesign from "@expo/vector-icons/AntDesign";

import Title from "../components/title";
import Entertainment from "../screens/entertainment";
import Games from "../screens/games";
import {Ionicons} from "@expo/vector-icons";
import Business from "../screens/business";
import Creative from "../screens/creative";
import HomeStack from "./home-stack-nav";

function Tabs() {
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator screenOptions={{headerShown: false}} id="1">
            <Tab.Screen
                name="HomeStack"
                component={HomeStack}
                options={{
                    tabBarShowLabel: false,
                    tabBarIcon: ({focused}) =>
                        <AntDesign name="home" size={25} color={focused ? "blue" : "black"}/>,
                }}
            />
            <Tab.Screen
                name="Business"
                component={Business}
                options={{
                    headerTitle: () => <Title title={"Business"}/>,
                    headerTitleAlign: 'center',
                    tabBarShowLabel: false,
                    tabBarIcon: ({focused}) =>
                        <Ionicons name="business-outline" size={25} color={focused ? "blue" : "black"}/>,
                    headerShown: true
                }}
            />
            <Tab.Screen
                name="Creative"
                component={Creative}
                options={{
                    headerTitle: () => <Title title={"Creative"}/>,
                    headerTitleAlign: 'center',
                    tabBarShowLabel: false,
                    tabBarIcon: ({focused}) =>
                        <AntDesign name="format-painter" size={25} color={focused ? "blue" : "black"}/>,
                    headerShown: true
                }}
            />
            <Tab.Screen
                name="Games"
                component={Games}
                options={{
                    headerTitle: () => <Title title={"Games"}/>,
                    headerTitleAlign: 'center',
                    tabBarShowLabel: false,
                    tabBarIcon: ({focused}) =>
                        <Ionicons name="game-controller-outline" size={30} color={focused ? "blue" : "black"}/>,
                    headerShown: true
                }}
            />
            <Tab.Screen
                name="Entertainment"
                component={Entertainment}
                options={{
                    headerTitle: () => <Title title={"Entertainment"}/>,
                    headerTitleAlign: 'center',
                    tabBarShowLabel: false,
                    tabBarIcon: ({focused}) =>
                        <AntDesign name="video-camera" size={25} color={focused ? "blue" : "black"}/>,
                    headerShown: true
                }}
            />
        </Tab.Navigator>
    )
}

export default Tabs