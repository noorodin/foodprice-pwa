import { AppCard } from "@/common/components/element/AppCard"

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-5xl items-center p-6">
      <AppCard className="w-full p-8">
        <h1 className="text-2xl font-bold text-app-title">FoodPrice</h1>
        <p className="mt-2 text-app-muted-foreground">
          محاسبه‌گر قیمت غذا آمادهٔ توسعه است.
        </p>
      </AppCard>
    </main>
  )
}
