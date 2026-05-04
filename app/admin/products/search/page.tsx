import ProductSearchForm from '@/components/products/ProductSearchForm'
import ProductTable from '@/components/products/ProductsTable'
import Heading from '@/components/ui/Heading'
import { prisma } from '@/src/lib/prisma'
import Link from 'next/link'


interface SearchPageProps {
    searchParams: Promise<{ search: string }>
}

async function searchProducts(searchTerm: string){
  const products = await prisma.product.findMany({
    where: {
      name:{
        contains: searchTerm,
        mode: 'insensitive'//  Búsqueda sin distinción entre mayúsculas y minúsculas
      }
      
    },
    include: {
      category: true,
    }
  })

  return products
}


export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { search } = await searchParams

    const products = await searchProducts(search)

  return (
   <>

   <Heading >Resultados de búsqueda: {search}</Heading>

   <div className="flex justify-end flex-col md:flex-row gap-5">
           
             
           <ProductSearchForm />
         </div>
   {products.length === 0 ? (

     <p className="text-center  mt-10 text-gray-500">No se encontraron productos para "{search}"</p>


   ) : (  
   <ProductTable 
     products={products}
   />
    )}
       
   </>
  )
}
