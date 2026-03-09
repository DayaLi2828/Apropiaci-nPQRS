export const getPqrs = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    mensaje: "Lista de todas las PQRS",
    datos: []
  });
};






