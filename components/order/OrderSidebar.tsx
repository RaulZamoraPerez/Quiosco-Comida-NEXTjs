export const dynamic = 'force-dynamic';
import { prisma  } from "@/src/lib/prisma"
import CategoryIcon from "../ui/CategoryIcon";
import Logo from "../ui/Logo";

type Category = {
    name: string;
    id: number;
    slug: string;
}

   async function getCategories(): Promise<Category[]>{
     return await prisma.category.findMany();
   } 

export default async function OrderSidebar() {

  const categories =  await getCategories()


  return (
    <aside className='md:w-72 md:h-screen bg-white '>
      <Logo/>
       <nav className="mt-10">
          {
            categories.map(category=>(
              <CategoryIcon 
                 key={category.id}
                 category={category}
              />
            ))
          }
       </nav>
    </aside>
  )
}
