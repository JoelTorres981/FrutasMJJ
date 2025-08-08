
import React from 'react';

const ModalProducto = ({ mostrar, cerrarModal, producto }) => {
  if (!mostrar) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <button className="cerrar-btn" onClick={cerrarModal}>X</button>
        <h2>{producto.nombre}</h2>
        <img src={producto.imagen} alt={producto.nombre} />
        <p><strong>Precio:</strong> ${producto.precio.toFixed(2)}</p>
        <p><strong>Detalles:</strong> {producto.descripcion}</p>
        <div>
        <button className='comprarboton'>Comprar</button>
      </div>
      </div>
    </div>
  );
};

export default ModalProducto;
