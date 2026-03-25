import Feather from '@expo/vector-icons/Feather';
import {useState} from "react";
import {Pressable} from "react-native";

function Checked() {
    const [isChecked, setIsChecked] = useState(false)

    return (
        <Feather onPress={() => setIsChecked(!isChecked)} name={isChecked ? "check-circle" : "circle"} size={30}
                 color={"black"}/>
    )
}

export default Checked