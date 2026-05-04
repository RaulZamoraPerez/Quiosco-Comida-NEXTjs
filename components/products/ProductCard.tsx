
import { Product } from '@prisma/client';
import { formatCurrency, getImagePath } from '../../src/utils/index';
import Image from 'next/image';
import AddProductButtom from './AddProductButtom';

interface Props{
    product: Product
}

export default function ProductCard({ product }: Props) {

  const imagePath  = getImagePath(product.image);
  return (
    <div className=' bg-white'>

        <Image 
          src={imagePath!}
          alt={`imagen del producto ${product.name}`}
          width={400}
          height={500}
        />
        <div className='p-5'>
            <h3 className='text-2xl font-bold'>
                {product.name}
            </h3>
            <p className='mt-5 font-black text-4xl text-amber-500'>{formatCurrency(product.price)}</p>
           <AddProductButtom
             product={product}
           />
        </div>
    </div>
  )
}
