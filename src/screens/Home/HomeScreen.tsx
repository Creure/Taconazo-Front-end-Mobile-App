import BottomMenuBar from "../../Components/BottomMenuBar/BottomMenuBar";

const HomeScreen = () => {
  return (
    <>
      {/* Main content */}
      <div style={{ paddingBottom: "100px" }}>
        <h1>Inicio</h1>
      </div>

      <BottomMenuBar
        leftItems={[
          {
            id: "home",
            icon: "/icons/home.png",
            label: "Inicio",
            onPress: () => console.log("Inicio"),
          },
          {
            id: "orders",
            icon: "/icons/orders.png",
            label: "Pedidos",
            onPress: () => console.log("Pedidos"),
          },
        ]}
        rightItems={[
          {
            id: "favorites",
            icon: "/icons/heart.png",
            label: "Favoritos",
            onPress: () => console.log("Favoritos"),
          },
          {
            id: "profile",
            icon: "/icons/user.png",
            label: "Perfil",
            onPress: () => console.log("Perfil"),
          },
        ]}
        onCenterPress={() => console.log("Nuevo pedido")}
      />
    </>
  );
};

export default HomeScreen;
