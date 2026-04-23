import Link from "next/link";
import React from "react";

interface Props {
  page: number;
  totalPages: number;
}

export default function ProductsPagination({ page, totalPages }: Props) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex justify-center py-10 gap-3">
      {page > 1 && (
        <Link
          href={`/admin/products?page=${page - 1}`}
          className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-gray-300 focus:outline-offset-9"
        >
          &laquo;
        </Link>
      )}

      {pages.map((currenPage) => (
        <Link 
             href={`/admin/products?page=${currenPage }`}
             className={`
                 ${currenPage === page ? 'bg-amber-400 font-black' : 'bg-white'}
                px-4 py-2 text-sm text-gray-900 ring-1 ring-gray-300 focus:outline-offset-9 
     
             }`}
             key={currenPage}
        
        >{currenPage}</Link>
      ))}

      {page < totalPages && (
        <Link
          href={`/admin/products?page=${page + 1}`}
          className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-gray-300 focus:outline-offset-9"
        >
          &raquo;
        </Link>
      )}
    </nav>
  );
}
