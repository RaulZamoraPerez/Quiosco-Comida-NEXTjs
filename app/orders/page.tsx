"use client"// swr solo  en clinete

import LatestOrderItem from "@/components/order/LatestOrderItem";
import OrderCard from "@/components/order/OrderCard";
import Logo from "@/components/ui/Logo";
import { OrderWithProducts } from "@/src/types";
import useSWR from "swr";


export default function page() {

    const url = '/orders/api'
    const fetcher = ()=> fetch(url).then(res => res.json()).then(data=> data)
    
    const {data, error, isLoading} = useSWR<OrderWithProducts[]>(url, fetcher, {
        refreshInterval: 10000, // refresca los datos cada x sgs
      revalidateOnFocus : false //no hace la consulta cada vez que el usuario vuelve a la pestaña,
    
    
       }
    )
  if (isLoading) return <p>Cargando...</p>

if(error) return <p>Error al cargar las ordenes</p>

  if (data) return (
    <>
        <h1 className="text-center mt-20 text-6xl font-black">Ordenes Listas</h1>

        <Logo/>

        {
            data.length ? (
               <div className="grid grid-cols-3 gap-5 max-w-5xl mx-auto mt-10">
                 {
                    data.map(order => (
                        <LatestOrderItem key={order.id} order={order}/>
                    )
                    )
                 }
               </div>

            ): (
                <p className="text-center mt-10 text-2xl">No hay ordenes listas</p>
            )
        }



    </>
  )
}
