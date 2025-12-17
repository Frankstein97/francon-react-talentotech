import React, { createContext, useState } from 'react'; 

// Context fot cart accesible for all 
export const CarritoContext = createContext(); 
export function CarritoProvider({ children }) 

{ 
    // Create empty Cart
    const [carrito, setCarrito] = useState([]); 
    // Define CRUD
    const agregarCarrito = (producto) => { 
        const encontroItem = carrito.find((item)=> item.id === producto.id); 
        if(!encontroItem){
             setCarrito([...carrito, producto])    ;
              }
        else{
            setCarrito(carrito.map((item)=> (item.id ===producto.id ?   { ...producto, cantidad: encontroItem.cantidad + 1}    :    item  )))    ;
        }
        }; 
      const decrementarCarrito = (producto) => { 
        const encontroItem = carrito.find((item)=> item.id === producto.id); 
        if(encontroItem.cantidad !== 1){
            setCarrito(carrito.map((item)=> (item.id ===producto.id ?   { ...producto, cantidad: encontroItem.cantidad -  1}    :    item  )))    ;
        }
        }; 

      const borrarItemCarrito= (producto) => { 
        const encontroItem = carrito.find((item)=> item.id === producto.id); 
        if(encontroItem !== 1){
            const nuevoCarrito = carrito.filter((item) => item !== encontroItem)
            setCarrito(nuevoCarrito)  ;
        }
        }; 

    const vaciarCarrito = () => { setCarrito([]); };
    
    const totalCompra = carrito.reduce((acumulador,elemento) => acumulador+ parseFloat(elemento.price)*parseInt(elemento.cantidad), 0);
    const totalItems = carrito.reduce((acumulador,elemento) => acumulador+ parseInt(elemento.cantidad), 0);
    const valor={ carrito, agregarCarrito, decrementarCarrito,  borrarItemCarrito, vaciarCarrito, totalCompra, totalItems };
    
    return ( 
            <CarritoContext.Provider value={valor}>
                {children} 
            </CarritoContext.Provider> 
        ); 

}