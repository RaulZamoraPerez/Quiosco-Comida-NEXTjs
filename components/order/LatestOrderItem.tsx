import { OrderWithProducts } from "@/src/types"

interface Props{
  order: OrderWithProducts
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
    in_progress: "bg-blue-100 text-blue-800"
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: "Pendiente",
    completed: "Completado",
    cancelled: "Cancelado",
    in_progress: "En Preparación"
  };
  return labels[status] || status;
};

const getOrderStatus = (isReady: boolean) => {
  return isReady ? "completed" : "pending";
};

export default function LatestOrderItem({ order }: Props) {
  const total = order.total;
  const statusString = getOrderStatus(order.status);
  const formattedDate = new Date(order.date).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  // Rotación mínima para efecto de nota pegada
  const rotation = (order.id % 2) === 0 ? 0.2 : -0.2; // ±0.2 grados (casi recta)

  return (
    <div 
      className="relative group cursor-pointer"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: "transform 0.3s ease"
      }}
    >
      {/* Alfiler decorativo */}
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-2 h-4 bg-red-500 rounded-full shadow-lg" />
        <div className="w-1.5 h-0.5 bg-red-600 mx-auto" />
      </div>

      {/* Sombra para efecto 3D */}
      <div className="absolute inset-0 bg-gray-400 rounded opacity-20 blur-md transform translate-y-0.5" />

      {/* Tarjeta principal */}
      <div className="relative bg-white p-4 rounded border-2 border-gray-300 shadow-lg group-hover:shadow-2xl transition-all group-hover:-translate-y-1 group-hover:scale-102">
        
       

        {/* Información cliente */}
        <div className="mb-3 pb-2 border-b border-gray-300">
          <p className="text-xs text-gray-600 font-semibold mb-1 tracking-wider">CLIENTE:</p>
          <p className="text-base font-bold text-gray-900 mb-2">{order.name}</p>
          <p className="text-xs text-gray-600 font-semibold mb-1 tracking-wider">FECHA:</p>
          <p className="text-xs text-gray-700">{formattedDate}</p>
        </div>

        {/* Productos - estilo lista */}
        <div className="mb-3 pb-2 border-b border-gray-300">
          <p className="text-xs text-gray-600 font-semibold mb-2 tracking-wider">ARTÍCULOS:</p>
          <ul className="space-y-1.5">
            {order.orderProducts.map((item) => (
              <li key={item.id} className="text-xs group/item hover:bg-yellow-50 p-1.5 rounded transition-colors">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800 group-hover/item:text-gray-900 truncate">{item.product.name}</span>
                  <span className="text-gray-700 font-bold ml-1">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
                <div className="text-xs text-gray-600 mt-0.5">
                  {item.quantity}x ${item.product.price.toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Total con decoración */}
        <div className="border-t-2 border-gray-400 pt-2 flex justify-between items-center">
          <p className="text-xs font-bold text-gray-900 tracking">TOTAL:</p>
          <p className="text-lg font-bold  ">${total.toFixed(2)}</p>
        </div>

        {/* Detalles decorativos de esquinas */}
        <div className="absolute top-1.5 right-1.5 w-0.5 h-0.5 bg-gray-300 rounded-full opacity-50" />
        <div className="absolute bottom-1.5 left-1.5 w-0.5 h-0.5 bg-gray-300 rounded-full opacity-50" />
      </div>
    </div>
  )
}
