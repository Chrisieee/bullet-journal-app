import "./global.css"
import {NavigationContainer} from "@react-navigation/native";

import Tabs from "./app/components/tab-nav";
import {GoalsProvider} from "./app/context/goals-context";

export default function App() {

    return (
        <GoalsProvider>
            <NavigationContainer>
                <Tabs/>
            </NavigationContainer>
        </GoalsProvider>
    );
}