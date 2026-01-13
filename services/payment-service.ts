import { apiClient } from "@/lib/api-client"
import type { PaymentData, PaymentMethod, PaymentResult } from "@/lib/types"

export const paymentService = {
  async processPayment(data: PaymentData): Promise<PaymentResult> {
    const response = await apiClient.post<PaymentResult>("/payments/process", data)
    return response.data
  },

  async getPaymentMethods(): Promise<PaymentMethod[]> {
    const response = await apiClient.get<PaymentMethod[]>("/payments/methods")
    return response.data
  },

  async addPaymentMethod(method: Partial<PaymentMethod>): Promise<PaymentMethod> {
    const response = await apiClient.post<PaymentMethod>("/payments/methods", method)
    return response.data
  },

  async deletePaymentMethod(id: string): Promise<void> {
    await apiClient.delete(`/payments/methods/${id}`)
  },

  async getPaymentHistory(page = 0, size = 10) {
    const response = await apiClient.get("/payments/history", {
      params: { page, size },
    })
    return response.data
  },

  async refundPayment(paymentId: string): Promise<PaymentResult> {
    const response = await apiClient.post<PaymentResult>(`/payments/${paymentId}/refund`)
    return response.data
  },
}
