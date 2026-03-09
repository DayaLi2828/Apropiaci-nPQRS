const getPqrs = () => {
  try {
    const data = [
      {
        id: 1,
        mensaje: "Hola mi nombre es Rosel."
      }
    ]
  } catch(error) {
    console.error("Error al obtener las PQRS", error);
    throw new Error("No se pudieron obtener las PQRS");
    
  }
};

export {getPqrs, getPqrsById, postPqrs, putPqrs, deletePqrs}