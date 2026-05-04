import { prisma } from "@/src/lib/prisma";


export async function GET(){
    const ordens = await prisma.order.findMany({
        take: 5,
        where:{
            orderReadyAt:{
                not:null
            }
    },
    orderBy:{
        orderReadyAt: "desc"
    },
    include:{
        orderProducts:{
            include:{
                product: true
            }
        }
    }

})
    return Response.json(ordens)
}