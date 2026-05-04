"use server"

import { prisma } from "@/src/lib/prisma"
import { ProductSchema } from "@/src/schema"
import { revalidatePath } from "next/cache"

export async function createProductAction(data: unknown) {
   
    const result = ProductSchema.safeParse(data)

    if(!result.success){ //si hay errores de validacion
         return{
            errors: result.error.issues
         }
    }

    await prisma.product.create({
        data: result.data
    })

    revalidatePath('/admin/products')
}


