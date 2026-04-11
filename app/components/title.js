import {View, Text} from 'react-native';

function Title({title}) {
    return (
        <View>
            <Text className="font-bold text-3xl">Bullet Journal | <Text className="text-xl">{title}</Text></Text>
        </View>
    );
}

export default Title