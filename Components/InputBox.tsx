import { Text, Pressable, StyleSheet, View, TextInput } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";


type Props = {
    icon: keyof typeof FontAwesome5.glyphMap;
    label: string;
    color: string;
}

export default function InputBox({icon, label, color}: Props){

    return (
        <View style={styles.inputContainer}>
            <TextInput style={styles.input} placeholder={label} />
            <FontAwesome5 style={styles.inputIcon} name={icon} size={24} color={color} />
        </View>

    )
}

const styles = StyleSheet.create({
    inputContainer:{
        width: '100%',
        marginBottom: 20,
        position: 'relative',
        marginTop:20
    },
    input:{
        backgroundColor: '#D9D9D9',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 15,
        fontSize: 16,
        paddingRight: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        height: 55
    },
    inputIcon: {
        position: 'absolute',
        right: 20,
        top: 17,
    },
})