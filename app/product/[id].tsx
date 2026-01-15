import { router, Stack, useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native";
import { getProductById } from "../../services/Product";
import { Button } from "../../components/Button";

export default function Screen(){
    const {id} = useLocalSearchParams();
    const idProduct = parseInt(id as string);
    const product = getProductById(idProduct);
    if(!product) return router.back();

    const handleButton = () => {
        alert('voce clicou no item: '+ id)
    }

    return(

        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{title:''}}/>
            <ScrollView style={styles.area}>
                <Image
                    style={styles.img}
                    source={{uri:product.image}}
                    resizeMode="cover"
                />
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.description}>{product.description}</Text>
                <View style={styles.priceArea}>
                    <Text style={styles.price}>{product.price}</Text>
                </View>
            </ScrollView>

            <View style={styles.buttonArea}>
                <Button
                    title='comprar agora'
                    onPress={handleButton}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    area:{
        flex:1,
        padding:10

    },
    img:{
        width:'100%',
        height:250,
        borderRadius:10,
        marginBottom:20
    },
    title:{
        fontSize:27,
        fontWeight:'bold',
        marginBottom:10,

    },
    description:{
        fontSize:15,
        color:'#55555',
        marginBottom:10

    },
    priceArea:{
        padding:10,
        borderRadius:10,
        backgroundColor:'#ccc'
    },
    price:{
        fontSize:22,
        textAlign:'center'
    },
    buttonArea:{
        padding:10
    }
})