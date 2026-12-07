import { forwardRef, type ReactNode } from "react"
import { type LucideIcon } from "lucide-react"
import { cn } from "@/common/lib/utils"
import { Button, type ButtonProps } from "@/common/components/basic/button"
import { Spinner } from "../basic/spinner"

type AppButtonProps = ButtonProps & {
  content?: ReactNode
  icon?: LucideIcon
  iconClassName?: string
  loading?: boolean
  smallIcon?: boolean
  noSvgSize?: boolean
}

const AppButton = forwardRef<HTMLButtonElement, AppButtonProps>(
  (
    {
      className,
      iconClassName,
      content,
      icon: Icon,
      type = "button",
      loading = false,
      disabled = false,
      smallIcon = false,
      noSvgSize = false,
      children,
      ...rest
    },
    ref
  ) => {
    return (
      <Button
        ref={ref}
        type={type}
        disabled={loading || disabled}
        className={cn(
          "cursor-pointer",
          !noSvgSize &&
            (loading || smallIcon ? "[&_svg]:size-4" : "[&_svg]:size-5"),
          className
        )}
        {...rest}
      >
        {loading ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <>{Icon && <Icon className={iconClassName} />}</>
        )}
        {content}
        {children}
      </Button>
    )
  }
)

AppButton.displayName = "AppButton"

export default AppButton
