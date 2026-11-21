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
  const [categoria, setCategoria] = useState("todos");{/* Armazena a categoria selecionada */}

  {/** Função para adicionar um item ao carrinho mostrando quantidade e preço*/}
  function addToCart(food: any) {
  setCart((current) => {
    const existeItem = current.find(
      (item) => item.id === food.id
    );

    if (existeItem) {
      return current.map((item) =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...current, { ...food, quantity: 1 }];
    });
  }
  {/* Função para remover um item do carrinho */}
  function removeFromCart(id: number) {
  setCart((current) =>
    current
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )   
      .filter((item) => item.quantity > 0)
    );
  }  

  {/* Filtra os alimentos com base na categoria selecionada */}
  const alimentosFiltrados = foods.filter((food) => 
    categoria === "todos" || food.category === categoria);

  return (
    <ScrollView  
      className="flex-1 bg-[#FFF7ED] px-5"
      showsVerticalScrollIndicator={false}>

      {/*Container com cabeçalho e icone de carrinho mostrando a quantidade de itens*/}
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
            {cart.reduce((total, item) => total + item.quantity, 0)} itens
          </Text>
        </View>

      </View>
      {/*Container contendo oferta especial e botão para pedir*/}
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
        {/*Container contendo os produtps, preço e valor*/}
        <TouchableOpacity className ="w-[23%] items-center rounded-2xl bg-white py-5" 
        onPress={() => setCategoria("Tradicional")}>
          
          <Text className ="text-4xl">
            🌭
          </Text>

          <Text className = "mt-2 text-sm font-bold text-[#211C19]">
            Tradicionais
          </Text> 
        </TouchableOpacity>

        <TouchableOpacity className="w-[23%] items-center rounded-2xl bg-white py-5"
        onPress={() => setCategoria("Especial")}>
          <Text className="text-4xl">
          🔥
          </Text>

          <Text className="mt-2 text-sm font-bold text-[#211C19]">
          Especiais
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className ="w-[23%] items-center rounded-2xl bg-white py-5"
        onPress={() => setCategoria("Bebidas")}>
          <Text className ="text-4xl">
          🥤
          </Text>

          <Text className = "mt-2 text-sm font-bold text-[#211C19]">
          Bebidas
          </Text> 
        </TouchableOpacity>

        <TouchableOpacity className="w-[23%] items-center rounded-2xl bg-white py-5"
        onPress={() => setCategoria("todos")}>
          <Text className ="text-4xl">
          🍽️
          </Text>

          <Text className="text-sm font-bold text-[#211C19]">
            Todos
          </Text>
        </TouchableOpacity>
      </View>
      {/*Container dos cards de alimentos*/}
      <View className ="mt-5 flex-row flex-wrap justify-between">
        {alimentosFiltrados.map((food) => (
          <FoodCard 
            key={food.id} 
            name={food.name}
            price={food.price}
            emoji={food.emoji}
            onAdd={() => addToCart(food)}
          />
          ))}
      </View>
      {/*Container do carrinho vazio*/}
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
        
        {cart.map((item) => (
        <View
        key={item.id}
        className="mt-4 flex-row items-center justify-between border-b border-orange-100 pb-4">
          <View>
            <Text className="font-bold text-[#211C19]">
              {item.emoji} {item.name}
            </Text>

            <Text className="mt-1 text-orange-500 font-bold">
              R$ {item.price.toFixed(2)}
            </Text>

            <Text className="mt-1 text-sm text-gray-500">
              Quantidade: {item.quantity}
            </Text>
          </View>

          <TouchableOpacity
          onPress={() => removeFromCart(item.id)}
          className="rounded-lg bg-red-500 px-3 py-2">
            <Text className="font-bold text-white">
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
          R$ {cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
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
