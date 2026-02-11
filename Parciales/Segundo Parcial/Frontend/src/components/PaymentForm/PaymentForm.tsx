import React, { useState } from "react";
import InputGroup from "../InputGroup/InputGroup";
import Button from "../Button/Button";
import { createPayment } from "../../services/PaymentService";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

const PaymentForm: React.FC<Props> = ({ onClose, onSuccess }) => {
  const [date, setDate] = useState("");
  const [articles, setArticles] = useState<{ first: string; second: number; third: number }[]>([]);
  const [totalPaid, setTotalPaid] = useState(0);

  // Agregar un nuevo artículo
  const addArticle = () => {
    setArticles([...articles, { first: "", second: 0, third: 0 }]);
  };

  // Eliminar el último artículo
  const removeArticle = () => {
    if (articles.length > 0) {
      setArticles(articles.slice(0, -1));
    }
  };

  // Actualizar los valores de un artículo
  const updateArticle = (index: number, field: keyof typeof articles[0], value: string | number) => {
    const newArticles = [...articles];
    newArticles[index] = {
      ...newArticles[index],
      [field]: value,
    };
    setArticles(newArticles);
  };

  // Enviar el pago al backend
  const handleSubmit = async () => {
    if (!date || articles.length === 0 || totalPaid <= 0) {
      alert("Todos los campos son obligatorios.");
      return;
    }

    // Convertir fecha de "YYYY-MM-DD" a "DD-MM-YYYY"
    const formattedDate = date.split("-").reverse().join("-");

    const paymentRequest = {
      date: formattedDate,
      articles,
      totalPaid
    };

    console.log("Enviando a API:", JSON.stringify(paymentRequest, null, 2));

    try {
      await createPayment(paymentRequest);
      alert("Pago registrado con éxito");
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Error del servidor:", error.response?.data || error);
      alert("Error al registrar el pago: " + (error.response?.data?.message || "Desconocido"));
    }
  };

  return (
    <div>
      <div className="mb-3">
        <label className="form-label">Fecha</label>
        <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      {articles.map((article, index) => (
        <InputGroup key={index} text="Producto">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre del producto"
            value={article.first}
            onChange={(e) => updateArticle(index, "first", e.target.value)}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Cantidad"
            value={article.second}
            onChange={(e) => updateArticle(index, "second", Number(e.target.value))}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Precio"
            value={article.third}
            onChange={(e) => updateArticle(index, "third", Number(e.target.value))}
          />
        </InputGroup>
      ))}

      <div className="d-flex justify-content-between mt-3">
        <Button title="Agregar Producto" onClick={addArticle} />
        <Button title="Eliminar Último" onClick={removeArticle} />
      </div>

      <div className="mt-3">
        <label className="form-label">Total Pagado</label>
        <input type="number" className="form-control" value={totalPaid} onChange={(e) => setTotalPaid(Number(e.target.value))} />
      </div>

      <div className="mt-4 d-flex justify-content-end">
        <Button title="Registrar Pago" onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default PaymentForm;
