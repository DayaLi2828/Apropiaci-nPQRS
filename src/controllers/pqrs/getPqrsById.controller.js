
export const getPqrsById = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    mensaje: `Detalle de la PQRS con ID: ${id}`,
    datos: { id: id }
  });
};