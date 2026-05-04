"use client"

import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import type { OrderWithProducts } from "@/src/types";
import useSWR from "swr";



export default  function page() {


//swr es una libreria de react para el manejo de datos en el cliente, es una alternativa a react query

const url = '/admin/orders/api'
const fetcher = ()=> fetch(url).then(res => res.json()).then(data=> data)

const {data, error, isLoading} = useSWR<OrderWithProducts[]>(url, fetcher, {
    refreshInterval: 3000, // refresca los datos cada 3sg, para mostrar las ordenes actualizadas sin necesidad de recargar la pagina
    //pero puede consumir muchos rcursos de bd pq hace consultas, por eso cada 6 segundos o checa tu
  revalidateOnFocus : false //no hace la consulta cada vez que el usuario vuelve a la pestaña, por ejemplo si el usuario esta en otra pestaña y vuelve a la pestaña de ordenes, no hace la consulta para actualizar las ordenes, por eso se pone false


   }
)




//   const refreshOrders = async () => {
//     "use server";

//     revalidatePath("/admin/orders"); //obliga a recargar la pagina para mostrar las ordenes actualizadas
    //manual pq debes presionar el boton para actualizar las ordenes, no es automatico
    //automatico es con api SWR o con sockets

    //swr es de next como react query se crea una api en api checala
    
//   };



if (isLoading) return <p>Cargando...</p>

if(error) return <p>Error al cargar las ordenes</p>

  if (data) return (
    <>
      <Heading>Administrar Ordenes</Heading>

      {/* <form action={refreshOrders}>
        <input
          type="submit"
          value="actualizar ordenes"
          className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"
        />
      </form> */}

      {data.length ? (
        <div className="grid grid-cols-1 lg:grid-cols-2  2xl:grid-cols-3 gap-5 mt-5 ">
          {data.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <p className="text-center">No hay ordenes pendientes</p>
      )}
    </>
  );
}
