import { cn } from "cn"
import type { ReactNode } from "react"

type AppCurrencyAmountProps = {
  amount: number
  currencyLabel: ReactNode
  locale: string
  className?: string
  amountClassName?: string
  currencyClassName?: string
}

function AppCurrencyAmount({
  amount,
  currencyLabel,
  locale,
  className,
  amountClassName,
  currencyClassName,
}: AppCurrencyAmountProps) {
  const formattedAmount = new Intl.NumberFormat(locale, {
    style: "decimal",
  }).format(amount)

  return (
    <p className={cn("flex items-baseline justify-start gap-1", className)}>
      <span className={cn(amountClassName)}>{formattedAmount}</span>
      <span className={cn("text-xs text-app-foreground", currencyClassName)}>
        {currencyLabel}
      </span>
    </p>
  )
}

export type { AppCurrencyAmountProps }
export { AppCurrencyAmount }
export default AppCurrencyAmount
