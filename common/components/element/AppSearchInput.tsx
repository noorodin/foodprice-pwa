import { Search } from "lucide-react"

import AppButton from "@/common/components/element/AppButton"
import AppInput from "@/common/components/element/AppInput"

type AppSearchInputProps = {
  name: string
  value: string
  placeholder: string
  onChange: (value: string) => void
  onSubmit: () => void
  onClear: () => void
  wrapperClassName: string
}

export function AppSearchInput({
  name,
  value,
  placeholder,
  onChange,
  onSubmit,
  onClear,
  wrapperClassName,
}: AppSearchInputProps) {
  return (
    <AppInput
      name={name}
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          onSubmit()
        }
      }}
      placeholder={placeholder}
      clearable
      onClear={onClear}
      clearClassName="!right-3 !left-auto"
      wrapperClassName={wrapperClassName}
      className="h-12 appearance-none rounded-full border-0 bg-secondary px-5 ps-10! pe-14! text-right text-sm shadow-none placeholder:text-app-muted-foreground hover:border-0 hover:bg-secondary focus-visible:ring-1 xl:text-base [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
      endAdornment={
        <AppButton
          type="button"
          variant="ghost"
          size="icon"
          aria-label={placeholder}
          onClick={onSubmit}
          className="absolute top-0 bottom-0 left-4 z-10 my-auto rounded-full text-app-foreground hover:bg-transparent hover:text-app-title active:translate-y-0! [&_svg]:size-6!"
        >
          <Search aria-hidden="true" />
        </AppButton>
      }
    />
  )
}
