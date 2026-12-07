"use client"

import {
  type ChangeEvent,
  type ComponentProps,
  type DragEvent,
  useState,
} from "react"
import { Download, File, FileImage, Trash2, UploadCloud } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/common/components/basic/attachment"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"

type AppAttachmentFile = {
  id: string
  name: string
  size: number
  status?: "uploading" | "success" | "error"
  progress?: number
  url?: string
}

type AppAttachmentProps = Omit<
  ComponentProps<typeof Attachment>,
  "children"
> & {
  files?: AppAttachmentFile[]
  defaultFiles?: AppAttachmentFile[]
  accept?: string
  multiple?: boolean
  maxSize?: number
  readOnly?: boolean
  disabled?: boolean
  error?: string
  onFilesChange?: (files: File[]) => void
  onRemove?: (file: AppAttachmentFile) => void
  onRetry?: (file: AppAttachmentFile) => void
  onDownload?: (file: AppAttachmentFile) => void
}

function createAttachmentFile(file: File, index: number): AppAttachmentFile {
  return {
    id: `${file.name}-${file.lastModified}-${index}`,
    name: file.name,
    size: file.size,
    status: "success",
  }
}

function AppAttachment({
  files,
  defaultFiles = [],
  accept,
  multiple = false,
  maxSize,
  readOnly = false,
  disabled = false,
  error,
  onFilesChange,
  onRemove,
  onRetry,
  onDownload,
  className,
  ...props
}: AppAttachmentProps) {
  const t = useTranslations("Common.attachment")
  const locale = useLocale()
  const canEdit = !readOnly && !disabled
  const [sizeError, setSizeError] = useState(false)
  const [uncontrolledFiles, setUncontrolledFiles] = useState(defaultFiles)
  const resolvedFiles = files ?? uncontrolledFiles
  const formatFileSize = (size: number) => {
    if (size < 1024) return t("sizeBytes", { size })
    if (size < 1024 * 1024)
      return t("sizeKilobytes", { size: Math.round(size / 1024) })
    return t("sizeMegabytes", { size: (size / (1024 * 1024)).toFixed(1) })
  }

  const selectFiles = (fileList: FileList | null) => {
    if (!fileList || !canEdit) return
    const selectedFiles = Array.from(fileList)
    const validFiles = maxSize
      ? selectedFiles.filter((file) => file.size <= maxSize)
      : selectedFiles
    setSizeError(validFiles.length !== selectedFiles.length)
    if (!validFiles.length) return

    if (files === undefined) {
      setUncontrolledFiles((currentFiles) => [
        ...currentFiles,
        ...validFiles.map(createAttachmentFile),
      ])
    }
    onFilesChange?.(validFiles)
  }
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFiles(event.target.files)
    event.target.value = ""
  }
  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    selectFiles(event.dataTransfer.files)
  }
  const handleRemove = (file: AppAttachmentFile) => {
    if (files === undefined) {
      setUncontrolledFiles((currentFiles) =>
        currentFiles.filter((currentFile) => currentFile.id !== file.id)
      )
    }
    onRemove?.(file)
  }

  return (
    <div
      dir={getDirection(locale)}
      className={cn("grid gap-3", className)}
      {...props}
    >
      {!readOnly && (
        <label
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-muted/30 px-4 py-6 text-center transition-colors hover:bg-muted/50 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <UploadCloud
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="font-medium">{t("dropzone")}</span>
          <span className="text-xs text-muted-foreground">
            {maxSize
              ? t("maxSize", { size: formatFileSize(maxSize) })
              : t("selectFile")}
          </span>
          <input
            className="sr-only"
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={!canEdit}
            onChange={handleInputChange}
          />
        </label>
      )}
      {(error || sizeError) && (
        <p className="text-sm text-destructive" role="alert">
          {error ?? t("maxSizeError", { size: formatFileSize(maxSize ?? 0) })}
        </p>
      )}
      {resolvedFiles.map((file) => {
        const Icon = file.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)
          ? FileImage
          : File
        const isUploading = file.status === "uploading"
        return (
          <Attachment
            key={file.id}
            state={file.status === "success" ? "done" : (file.status ?? "done")}
            className="w-full"
          >
            <AttachmentMedia>
              <Icon aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle dir="auto">{file.name}</AttachmentTitle>
              <AttachmentDescription>
                {isUploading
                  ? t("uploading", { progress: file.progress ?? 0 })
                  : file.status === "error"
                    ? t("uploadError")
                    : formatFileSize(file.size)}
              </AttachmentDescription>
              {isUploading && (
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${file.progress ?? 0}%` }}
                  />
                </div>
              )}
            </AttachmentContent>
            <AttachmentActions>
              {file.url && (
                <AttachmentAction
                  aria-label={t("download", { name: file.name })}
                  onClick={() => onDownload?.(file)}
                >
                  <Download aria-hidden="true" />
                </AttachmentAction>
              )}
              {file.status === "error" && onRetry && (
                <AttachmentAction
                  aria-label={t("retry", { name: file.name })}
                  disabled={disabled}
                  onClick={() => onRetry(file)}
                >
                  <UploadCloud aria-hidden="true" />
                </AttachmentAction>
              )}
              {!readOnly && (
                <AttachmentAction
                  aria-label={t("remove", { name: file.name })}
                  disabled={disabled || isUploading}
                  onClick={() => handleRemove(file)}
                >
                  <Trash2 aria-hidden="true" />
                </AttachmentAction>
              )}
            </AttachmentActions>
          </Attachment>
        )
      })}
    </div>
  )
}

export type { AppAttachmentFile, AppAttachmentProps }
export { AppAttachment }
export default AppAttachment
