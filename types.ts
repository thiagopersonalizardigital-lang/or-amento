
export interface BudgetData {
  clientName: string;
  budgetType: string;
  date: string;
  productType: string;
  size: string;
  applicationLocation: string;
  totalValue: string;
  paymentMethod: string;
  productionTime: string;
  deliveryType: string;
  observations: string[];
}

export enum PaymentMethod {
  PIX = 'Pix',
  CARD = 'Cartão',
  CASH = 'Dinheiro',
  TRANSFER = 'Transferência'
}

export enum DeliveryType {
  PICKUP = 'Retirada no local',
  DELIVERY = 'Entrega'
}
