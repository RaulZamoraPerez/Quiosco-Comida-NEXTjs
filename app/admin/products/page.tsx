import ProductSearchForm from "@/components/products/ProductSearchForm";
import ProductsPagination from "@/components/products/ProductsPagination";
import ProductTable from "@/components/products/ProductsTable";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";


async function productCount() {
  return await prisma.product.count()
}

async function getProducts(page: number, pageSize= 10) {
 
 

  const products = await prisma.product.findMany({
    take: pageSize,                //limitar
    skip: (page - 1) * pageSize,  //saltar
    include:{
      category: true
    },
    
  })
  return products
}

//tipado para la funcion getProducts
export type ProductsWithCategory = Awaited<ReturnType<typeof getProducts>>

interface Props{
  searchParams : Promise<{page?: string}>
}

export default async  function page({searchParams}: Props) {

  const page = Number((await searchParams).page) || 1 // Si no hay página, se establece en 1
  
  if(!page) return 

  const size = 10

   if(page < 0) redirect('/admin/products')
  

  const [products, totalProducts] = await Promise.all([
     getProducts(+page, size),
     productCount()
   ])

  //
  const totalPages = Math.ceil(totalProducts / size)
// redirigir si la página solicitada es mayor que el total de páginas
  if(page > totalPages) redirect('/admin/products')
  

  
  return (
   <>
      <Heading >
        Administrar Productos
      </Heading>

      <div className="flex justify-between flex-col md:flex-row gap-5">
        <Link
          className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"
           href="/admin/products/new">
          Crear nuevo producto
        </Link>

        <ProductSearchForm />
      </div>

     

      <ProductTable products={products}/>

      <ProductsPagination 
        page={+page}
        totalPages={totalPages}
      />

   </>
  )
}
