import{
    Text,
    TouchableOpacity,
    View,
    Image,
} from "react-native";

type FoodCardProps = {
    name: string;
    price: number;
    emoji: string;
    image: any;
    onAdd: () => void;
};

export default function FoodCard({
    name, 
    price, 
    emoji,
    image,
    onAdd,
}: FoodCardProps){
    return(
    <View className = "mb-5 w-[48%] p-4 border border-orange-100 bg-white rounded-2xl flex-shrink-0">
        <Image 
         source = {image}
         style ={{
            width: "100%",
            height: 140,
            resizeMode: "cover",
            alignSelf: "center"
         }}/>

        <Text className = "mt-3 text-lg font-bold text-center text-[#211C19]">
            {name}
        </Text>

        <Text className = "mt-2 text-center font-bold text-orange-500"> 
            R$ {price.toFixed(2)}
        </Text>

        <TouchableOpacity 
            onPress = {onAdd}
            className = "mt-4 rounded-xl bg-orange-500 px-3 py-3">
            <Text className = "text-center font-bold text-white">
                Adicionar
            </Text>
        </TouchableOpacity>
    </View>
    );
}