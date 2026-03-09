export const putPqrs = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    mensaje: `La PQRS con ID: ${id} ha sido actualizada`,
    datos: [
      { id }
    ]
  });
};