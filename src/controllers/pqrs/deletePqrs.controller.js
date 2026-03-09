export const deletePqrs = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    mensaje: `La PQRS con ID: ${id} eliminada correctamente`,
    id_eliminado: id
  });
};