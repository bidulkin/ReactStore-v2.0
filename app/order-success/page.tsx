import { Suspense } from "react"
import OrderSuccessClient from "./order-success-client"

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-muted-foreground text-sm">Завантаження...</div>
        </div>
      }
    >
      <OrderSuccessClient />
    </Suspense>
  )
}
