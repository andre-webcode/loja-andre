import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Product } from "../types/product"
import { Link } from "expo-router";

type Props = {
    data: Product;
}
export const ProductItem = ({ data }: Props) => {
    return (
        <Link href={`/product/${data.id}`} asChild>
            <Pressable style={styles.container}>
                <Image
                    style={styles.img}
                    source={{ uri: data.image }}
                    resizeMode="cover"
                />
                <View>
                    <Text style={styles.info}>{data.title}</Text>
                    <Text style={styles.description}>{data.description}</Text>
                    <Text style={styles.price}>{data.price}</Text>
                </View>
            </Pressable>
        </Link>
    )

}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 20
    },
    img: {
        width: 100,
        height: 100,
        borderRadius: 10,
        backgroundColor: '#cccc',
        marginRight: 20
    },
    info: {
        flex: 1
    },
    description: {
        fontSize: 13,
        color: '#55555',
        marginBottom: 10
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'right'
    }
})