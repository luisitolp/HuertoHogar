import React from 'react'

export default function LSTP_Producto(props) {
  const  { code, image, name, description, price } = props
  
    function addToKart() {
      const productos = JSON.parse(localStorage.getItem('productos')) || []
      productos.push(props)
      localStorage.setItem('productos', JSON.stringify(productos))
      console.log(productos)
    }

  return (
   <>
    <div className="producto">
      <div className="producto-imagen" style={{ backgroundImage: `url(${image})` }}></div>
      <div className="producto-nombre">{name}</div>
      <div className="producto-descripcion">{description}</div>
      <div className="producto-precio">{price}</div>
      <button className ="btn_karrito" onClick={()=>addToKart()}>Añadir al carro</button>
    </div>
   
   </>
  )
}
