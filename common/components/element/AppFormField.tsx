import type { ComponentProps } from "react"
import {
  type Control,
  type FieldPath,
  type FieldValues,
  useController,
} from "react-hook-form"
import AppInput from "@/common/components/element/AppInput"

type AppFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Omit<
  ComponentProps<typeof AppInput>,
  "name" | "defaultValue" | "value" | "onChange"
> & {
  name: TName
  control: Control<TFieldValues>
}

export function AppFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ name, control, ...props }: AppFormFieldProps<TFieldValues, TName>) {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control })

  return (
    <AppInput
      {...field}
      {...props}
      value={field.value ?? ""}
      error={error?.message}
    />
  )
}

export default AppFormField
