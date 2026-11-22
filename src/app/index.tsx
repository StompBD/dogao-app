import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from "react-native";
import FoodCard from "../components/FoodCard";
import { foods } from "../constants/foods";
import {useState} from "react";

export default function HomeScreen() {
  const [cart, setCart] = useState<any[]>([]);
  const [categoria, setCategoria] = useState("todos");{/* Armazena a categoria selecionada */}
  const [pesquisa, setPesquisa] = useState("");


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
  
  const alimentosFiltrados = foods.filter((food) => {
    const correspondeCategoria =
      categoria === "todos" || food.category === categoria;

    const correspondePesquisa =
      food.name.toLowerCase().includes(pesquisa.toLowerCase());

    return correspondeCategoria && correspondePesquisa;
    });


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
      
      {/* Barra de pesquisa */}
      <View className="mt-4 mb-5 flex-row items-center rounded-2xl border border-orange-200 bg-white px-4 py-3">

        <Text className="mr-3 text-xl">
          🔍
        </Text>

        <TextInput
          className="flex-1 text-base text-[#211C19]"
          placeholder="Pesquisar no cardápio..."
          placeholderTextColor="#9CA3AF"
          value={pesquisa}
          onChangeText={setPesquisa}
        />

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
            image={food.image}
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
