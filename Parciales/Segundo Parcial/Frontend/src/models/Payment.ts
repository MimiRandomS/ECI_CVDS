import { DetailArticle } from './DetailArticle';
import { PaymentStatus } from './enums/PaymentStatus';

export interface Payment {
    transactionNumber: string;
    date: string;
    status: PaymentStatus;
    totalAmount: number;
    articles: DetailArticle[];
    totalPaid: number;
}