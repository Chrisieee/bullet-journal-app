import {createContext, useContext, useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const GoalsContext = createContext()

export function GoalsProvider({children}) {
    const [goals, setGoals] = useState([{
        id: 1,
        goal: "test",
        done: false
    }])
    const [goalData, setGoalData] = useState({goal: ""})
    const [number, setNumber] = useState(1)

    const getGoals = async () => {
        try {
            const value = await AsyncStorage.getItem('goals')
            const jsonValue = value != null ? await JSON.parse(value) : [{
                id: 1,
                goal: "test",
                done: false
            }]
            setGoals(jsonValue)
        } catch (e) {
            console.log(e.message)
        }
    }

    const saveGoals = async () => {
        try {
            const jsonValue = JSON.stringify(goals)
            await AsyncStorage.setItem('goals', jsonValue)
        } catch (e) {
            console.log(e.message)
        }
    }

    const checkGoal = (id, done) => {
        setGoals(goals.map(item =>
            item.id === id
                ? {...item, done: done}
                : item
        ))
    }

    const goalHandler = ({value}) => {
        setGoalData({
            ...goalData,
            goal: value,
        })
    }

    const addGoal = () => {
        setGoals([
            ...goals, {
                id: number,
                goal: goalData.goal,
                done: false
            }
        ])
        setNumber(number + 1)
        setGoalData({goal: ""})
    }

    const deleteGoal = (id) => {
        setGoals(goals.filter(item => item.id !== id))
    }

    useEffect(() => {
        getGoals();
    }, []);

    useEffect(() => {
        console.log(goals)
        saveGoals()
    }, [goals]);

    return (
        <GoalsContext.Provider value={{goals, setGoals, checkGoal, addGoal, goalHandler, deleteGoal}}>
            {children}
        </GoalsContext.Provider>
    );
}

export function useGoals() {
    return useContext(GoalsContext)
}