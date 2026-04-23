"use server";

import { prisma } from "@/src/lib/prisma";
import { orderSchema } from "@/src/schema";
import { OrderWithProducts } from "@/src/types";

export async function createOrderAction(data: unknown) {
   
   const result = orderSchema.safeParse(data)

   if(!result.success){ //si hay errores de validacion
      return{
         errors: result.error.issues
      }
   }

   try {
      await prisma.order.create({
         data:{
            name: result.data.name,
            total: result.data.total,
            orderProducts:{
               create: result.data.order.map(product => ({
                    productId: product.id,
                    quantity: product.quantity,
            }))
            }
         }
      })
   } catch (error) {
      console.error("Error creating order:", error);
   }
}


export async function getPendingOrders() : Promise< OrderWithProducts[]> {
  const orders = await prisma.order.findMany({
     where:{
      status: false
     },
     include:{
      orderProducts:{
         include:{
            product: true //para traer toda la info del producto
         }
      }
     }
  })
  return orders
}
