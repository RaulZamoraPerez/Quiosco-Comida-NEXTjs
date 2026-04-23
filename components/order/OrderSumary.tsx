"use client"
import { useStore } from "@/src/store"
import ProductDetails from "./ProductDetails"
import { useMemo } from "react"
import { formatCurrency } from "@/src/utils"
import { createOrderAction } from "@/actions/order.actions"
import { orderSchema } from "@/src/schema"
import { toast } from "react-toastify"

export default function OrderSumary() {

  const order = useStore(state=> state.order)
  const total = useMemo(()=> order.reduce((total, item) => total + item.quantity * item.price, 0), [order])
  const clearOrder = useStore(state=>state.clearOrder)


  const handleCreateOrder = async (formData: FormData) => {

    const data ={
      name: formData.get('name'),
      total: total,
      order: order
    }

    //validacion del cliente

    const result = orderSchema.safeParse(data)

    
    if(!result.success){
      result.error.issues.forEach((issue)=>{
        toast.error(issue.message) //mostrar errores de validacion
      })
      return
    }

    //crear la orden 
    const response = await createOrderAction(data)
    //verificar si hay errores de server
    if(response?.errors){
      response.errors.forEach((issue)=>{
        toast.error(issue.message) //mostrar errores de validacion de server
      })
      
    }

      toast.success("Pedido realizado correctamente")
    clearOrder() //limpiar el carrito
  }


  return (
    <aside className="lg:h-screen lg:overflow-y-scroll md:w-64 lg:w-96 p-5">
        <h1 className="text-4xl text-center font-black">mi pedido</h1>

        {order.length === 0 ? (
          <p className="text-center my-10">El carrito esta vacio </p>)
          :
          <div className="mt-5">
            {order.map(item=>(
              <ProductDetails 
                key={item.id}
                item={item}
              />
            ))}

            <p className="text-2xl mt-20 text-center">
              Total a pagar : {''}
              <span className="
              font-bold ">{formatCurrency(total)}</span>
            </p>

            <form 
               className="w-full mt-10 space-y-5"
               action={handleCreateOrder}
            >

              <input
                type="text" 
                placeholder="Tu nombre"
                className="bg-white w-full p-2 border border-gray-100 "
                name="name"
              />

              <input 
                type="submit"
                className="p-2 rounded uppercase text-white bg-black w-fulll text-center cursor-pointer font-bold"
                value="Confirmar pedido"
              />

            </form>

          </div>
        }
    </aside>
  )
}
