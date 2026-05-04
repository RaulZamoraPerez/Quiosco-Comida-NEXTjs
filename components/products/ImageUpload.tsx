"use client";

import { getImagePath } from "@/src/utils";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { useState } from "react";
import { TbPhotoPlus } from "react-icons/tb";


interface Props{
   image?: string
}

export default function ImageUpload({image}: Props  ) {

    const [imageUrl, setImageUrl] = useState("")
  return (
    <CldUploadWidget
        onSuccess={(result, {widget})=>{
            
            if(result.event === "success"){
                widget.close() // cerrar el widget de carga después de subir la imagen
                //@ts-ignore    
                setImageUrl(result.info.secure_url) // url de la imagen que se subio a cloudinary

            }

        }} 
        uploadPreset="quiosco_comida"
        options={{
            maxFiles: 1, // Limitar a una sola imagen
            
        }}
    >
      {({ open }) => (
        <>
        <div className="space-y-2">
          <label className="text-slate-800">Imagen producto</label>

          <div
            className="relative cursor-pointer hover:opacity-70 transition p-18 border-neutral-500 flex flex-col justify-center items-center gap-4 text-neutral-600 bg-slate-100"
            onClick={() => open()}
          >
            <TbPhotoPlus size={30} className="text-slate-800" />
            <p className="text-lg font-semibold">agregar imagen</p>

            {
                imageUrl && (
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            fill// hace que la imagen ocupe todo el contenedor
                            src={imageUrl} 
                            alt="Imagen del producto" 
                           style={{objectFit:'contain'}}
                        />
                    </div>
                )
            }
          </div>
        </div>


        {
          image &&  !imageUrl &&  (
             <div className="space-y-2">
                <label>imagen actual:</label>
                 <div className="relative w-64 h-64">
                  <Image 
                    fill
                    src={getImagePath(image)!}
                    alt="imagen producto"  
                    style={{objectFit: 'contain'}}
                
                />
                 </div>
               </div>
          )
        }

          <input 
            name="image"
            type="hidden" 
            defaultValue={imageUrl ? imageUrl : image}
         />

        </>
      )}
    
    </CldUploadWidget>
  );
}



//next-cloudinary  - lieria
//solo se puede usar en el cliente, no en el servidor

//uploadPreset: es una configuración predefinida en tu cuenta de Cloudinary que determina cómo se manejarán las imágenes cargadas, como la carpeta de destino, las transformaciones aplicadas, etc
// en cloudinary debes ir a config a updaload crear un preset darle un nombre habilitar el presets 
//y darle un nombre y si es tipo signed o unsigned y ya
//le damos unsigned pq estamos enviando desde nuestro cliente

//el nombre que le puse fue quiosco_comida 
