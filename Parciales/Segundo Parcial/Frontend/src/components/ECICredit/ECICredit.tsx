import { Container } from "../Container/container";
import Card from "../Card/Card";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import { useState, useEffect } from "react";
import { getAllPayments } from "../../services/PaymentService";
import { Payment } from "../../models/Payment";
import PaymentForm from "../PaymentForm/PaymentForm";

function ECICredit() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [payments, setPayments] = useState<Payment[]>([]);

    const fetchPayments = async () => {
        try {
            const data = await getAllPayments();
            setPayments(data);
        } catch (error) {
            console.error("Error obteniendo los pagos:", error);
        }
    };

    useEffect(() => {
        fetchPayments();
    }, []);

    return (
        <>
            <Container>
                <Button title="Registrar Pago" onClick={() => setIsModalOpen(true)} />
                <Modal
                    id="modal-1"
                    title="Registrar Pago"
                    body={<PaymentForm onClose={() => setIsModalOpen(false)} onSuccess={fetchPayments} />}
                    footer={null} // No es necesario un footer aquí
                    show={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                />
            </Container>

            {/* Contenedor con la lista de pagos */}
            <Container>
                {payments.length === 0 ? (
                    <p>No hay pagos registrados.</p>
                ) : (
                    payments.map((payment) => (
                        <Card key={payment.transactionNumber} title={`Número de Transacción: #${payment.transactionNumber}`} 
                            content={
                                <>
                                    <p><strong>Fecha:</strong> {payment.date}</p>
                                    <p><strong>Estado:</strong> {payment.status}</p>
                                    <p><strong>Total Pagado:</strong> ${payment.totalPaid.toFixed(2)}</p>
                                    <p><strong>Total a Pagar:</strong> ${payment.totalAmount.toFixed(2)}</p>
                                    <hr />
                                    <p><strong>Detalles de los artículos:</strong></p>
                                    <ul>
                                        {payment.articles.map((article, index) => (
                                            <li key={index}>
                                                {article.product.name} - {article.quantity} x ${article.price.toFixed(2)}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            } 
                        />
                    ))
                )}
            </Container>
        </>
    );
}

export default ECICredit;
