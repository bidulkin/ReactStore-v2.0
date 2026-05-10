import { Suspense } from "react"
import AccountPageClient from "./account-page-client"

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-muted-foreground text-sm">Завантаження...</div>
        </div>
      }
    >
      <AccountPageClient />
    </Suspense>
  )
}
