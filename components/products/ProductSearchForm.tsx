"use client"
import { SearchSchema } from '@/src/schema'
import { redirect } from 'next/navigation'
import { toast } from 'react-toastify'


export default function ProductSearchForm() {

     const handleSearchForm =(formData: FormData)=> {

        const data ={
            search: formData.get('search')
        }
        const result = SearchSchema.safeParse(data)
        if(!result.success){
            result.error.issues.forEach((issue)=>{
                toast.error(issue.message)
            })

            return 
        }
        //redirigir a la página de resultados de búsqueda
        redirect(`/admin/products/search?search=${result.data.search}`)

        
    }
  return (
    <form 
      className=' bg-white flex items-center justify-center '
     action={handleSearchForm}
    >

        <input
         type='text'
         placeholder='buscar producto' 
         className= "w-full p-2 placeholder-gray-400 "
         name='search'
        />

        <input 
            type="submit" 
            value={"buscar"}
            className='bg-indigo-600 text-white cursor-pointer uppercase p-2'/>
    </form>
  )
}
