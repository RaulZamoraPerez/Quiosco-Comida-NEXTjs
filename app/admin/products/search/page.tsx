import ProductTable from '@/components/products/ProductsTable'
import Heading from '@/components/ui/Heading'
import { prisma } from '@/src/lib/prisma'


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

   <ProductTable 
     products={products}
   />
       
   </>
  )
}
