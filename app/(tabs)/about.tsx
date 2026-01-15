import { Image, StyleSheet, Text, View } from "react-native";

export default function Screen(){
    return(
        <View style={styles.container}>
            <Image
                source={require('../../assets/andre.png')}
                style={styles.image}
            />
            <Text style={styles.texto}>Luiz Andre <br /> Desenvolvedor FullStack</Text>
            {/* <Text style={styles.texto}>Desenvolvedor fullStack</Text> */}
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    image:{
        width:500,
        height:500,
        marginBottom:20,
        resizeMode:'contain'
    },
    texto:{
        fontSize:20,
        fontWeight:'bold',
        textAlign:'center'
    }
})