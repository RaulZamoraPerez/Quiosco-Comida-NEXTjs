import { prisma } from "@/src/lib/prisma"



//swr necesita una api
//esta api se llama desde el cliente

export async function GET() {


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
     

    return Response.json(orders)
}

//https://swr.vercel.app/
//deencia swr 


