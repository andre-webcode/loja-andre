import { router, Stack, useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { getCategoriesById } from "../../../services/Category";
import { getProductsByCategory } from "../../../services/Product";
import { ProductItem } from "../../../components/product-item";

export default function Screen() {
    const { id } = useLocalSearchParams();
    const idCategory = parseInt(id as string);
    const category = getCategoriesById(idCategory);
    if(!category) return router.back();
    const products = getProductsByCategory(idCategory)

    return (
        <View style={styles.container}>
            <Stack.Screen options={{title:category.title}}/>
            <FlatList
                data={products}
                renderItem={({item})=> <ProductItem data={item}/>}
                keyExtractor={item => item.id.toString()}
                style={styles.list}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    list:{
        flex:1,
        width:'100%',
        padding:20
    }
})