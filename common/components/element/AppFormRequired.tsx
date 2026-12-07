type AppFormRequiredProps = {
  required: boolean | undefined
}

function AppFormRequired({ required }: AppFormRequiredProps) {
  return (
    required && (
      <span className="relative inset-s-0.5 top-0.5 inline-flex text-sm leading-3 text-destructive">
        *
      </span>
    )
  )
}

export default AppFormRequired
