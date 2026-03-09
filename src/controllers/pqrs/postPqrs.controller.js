export const postPqrs = (req, res) => {
  const { id } = req.params;
  res.status(201).json({
    mensaje: "Nueva PQRS creada con éxito en el sistema",
    datos: req.body
  });
};
