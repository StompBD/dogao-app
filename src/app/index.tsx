import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FoodCard from "../components/FoodCard";
import { foods } from "../constants/foods";
import {useState} from "react";

export default function HomeScreen() {
  const [cart, setCart] = useState<any[]>([]);
  function addToCart(food: any) {
    setCart((current) => [...current, food]);

  }
  function removeFromCart(index: number) {
    setCart((current) => 
    current.filter((_, itemIndex) => itemIndex !== index));
  }
  
  
  return (
    <ScrollView  
      className="flex-1 bg-[#FFF7ED] px-5"
      showsVerticalScrollIndicator={false}>
    
      <View className="mb-6 mt-14 flex-row items-center justify-between">

        <View>
          <Text className="text-3xl font-extrabold text-[#211C19]">
            🌭 DISK DOG
          </Text>

          <Text className="mt-1 text-sm text-gray-500">
            Seu dogão, do seu jeito!
          </Text>
        </View>

        <View className="items-center rounded-2xl bg-orange-500 px-4 py-3">
          <Text className="text-xl">
            🛒
          </Text>

          <Text className="text-xs font-bold text-white">
            {cart.length} itens
          </Text>
        </View>

      </View>

      <View className = "rounded-3xl bg-[#211C19] p-6">
        <Text className = "text-sm font-bold text-orange-400">
          🔥 OFERTA ESPECIAL
        </Text>

        <Text className = "mt-2 text-3xl font-bold text-white">
          Dogão + Bebida 🌭
        </Text>

        <Text className = "mt-2 text-base text-gray-300">
          Uma combinação deliciosa para matar sua fome!
        </Text>

        <TouchableOpacity className = "mt-5 self-start rounded-xl bg-orange-500 px-5 py-3">
          <Text className = "font-bold text-white">
            Peça agora!!!
          </Text>
        </TouchableOpacity>

      </View>

      <Text className = "mt-4 mb-8 text-2xl font-bold text-[#211C19]">
        Nosso Cardápio
      </Text>

      <View className ="flex-row justify-between">

        <TouchableOpacity className ="w-[30%] items-center rounded-2xl bg-white py-5">
          <Text className ="text-4xl">
            🌭
          </Text>

          <Text className = "mt-2 text-sm font-bold text-[#211C19]">
            Tradicionais
          </Text> 
        </TouchableOpacity>

        <TouchableOpacity className="w-[30%] items-center rounded-2xl bg-white py-5">
          <Text className="text-4xl">
          🔥
          </Text>

          <Text className="mt-2 text-sm font-bold text-[#211C19]">
          Especiais
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className ="w-[30%] items-center rounded-2xl bg-white py-5">
          <Text className ="text-4xl">
          🥤
          </Text>

          <Text className = "mt-2 text-sm font-bold text-[#211C19]">
          Bebidas
          </Text> 
        </TouchableOpacity>
      </View>

      <View className ="mt-5 flex-row flex-wrap justify-between">
        {foods.map((food) => (
          <FoodCard 
            key={food.id} 
            name={food.name}
            price={food.price}
            emoji={food.emoji}
            onAdd={() => addToCart(food)}
          />
          ))}
      </View>
      <View className = "mt-8 mb-8 rounded-3xl bg-white p-5 border border-orange-100">
        <Text className = "text-2xl font-extrabold text-[#211C19]">
          🛒 Meu Carrinho
        </Text>
        <Text className = "mt-1 text-sm text-gray-400">
          {cart.length} itens adicionados
        </Text>
        {cart.length === 0 ? (
          <Text className = "mt-5 text-center text-gray-400">
            Seu carrinho está vazio.
          </Text>
        ) : (
        <>
        {cart.map((item, index) => (
        <View
        key  ={index}
        className = "mt-4 flex-row items-center justify-between border-b border-orange-100 pb-4">
          <View>
            <Text className = "font-bold text-[#211C19]">
              {item.emoji} {item.name}
            </Text>

            <Text className = "mt-1 text-orange-500 font-bold">
              R$ {item.price.toFixed(2)}
            </Text>
          </View>
          <TouchableOpacity 
          onPress={() => removeFromCart(index)}
          className = "rounded-lg bg-red-500 px-3 py-2">
            <Text className ="font-bold text-white">
              Remover
            </Text>

          </TouchableOpacity>
        </View>
      
      ))}
        <View className = " mt-5 flex-row justify-between">
          <Text className="text-lg font-bold text-[#211C19]">
            Total:
          </Text>

          <Text className="text-xl font-extrabold text-orange-500">
            R$ {cart.reduce((total, item) => total + item.price, 0).toFixed(2)}
          </Text>
        </View>
          <TouchableOpacity className="mt-5 rounded-xl bg-orange-500 py-4">
            <Text className="text-center font-bold text-white">
              Finalizar pedido
            </Text>
          </TouchableOpacity>
        </>
          )}
      </View>
      
    </ScrollView>
  );
}
