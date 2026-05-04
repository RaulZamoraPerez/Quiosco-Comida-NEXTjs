"use client";

import { updateProductAction } from "@/actions/update-product.action";
import { ProductSchema } from "@/src/schema";
import { useParams, useRouter } from "next/navigation";

import { toast } from "react-toastify";




export default function EditProductForm({children}:{children:React.ReactNode}) {

    const  params = useParams()
    const id = Number(params.id)

    const router = useRouter()
    const handleSubmit = async (formData:FormData) => {

        const data ={
            name: formData.get("name"),
            price: formData.get("price"),
            categoryId: formData.get("categoryId"),
            image: formData.get("image")

        }
      
        const result = ProductSchema.safeParse( data)

        if(!result.success){
            result.error.issues.forEach(i=>{
                toast.error(i.message)
            })
            return
        }
  

        const response = await updateProductAction(result.data, id)
            if(response?.errors){
                response.errors.forEach((error: { message: string }) => {
                    toast.error(error.message);
                })
                return
        }
        toast.success("Producto actualizado correctamente")
        router.push("/admin/products")


      
    }
  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
       
       <form className="space-y-5" 
          action={handleSubmit}
        >


    {children}

        <input 
        type="submit"  
        className="bg-indigo-600 hover:bg-indigo-800 text-white p-3 w-full mt-5  uppercase font-bold cursor-pointer"
        value="Guardar cambios"
        />

       </form>
      
    </div>
  )
}



