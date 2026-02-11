import api from "./api";
import { PaymentRequest } from "../models/PaymentRequest";
import { Payment } from "../models/Payment";

export const getAllPayments = async (): Promise<Payment[]> => {
    const response = await api.get<Payment[]>('/ECICredit/Payment/getAll');
    return response.data;
};

export const createPayment = async (paymentRequest: PaymentRequest): Promise<Payment> => {
    const response = await api.put<Payment>('/ECICredit/Payment/createPayment', paymentRequest);
    return response.data;
};
