import { TrashIcon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import useDeleteContent from "@/hooks/mutation/use-delete-content"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"

type DeleteContentButtonProps = {
  content_id: string
}

export default function DeleteContentButton({
  content_id,
}: DeleteContentButtonProps) {
  const client = useQueryClient()
  const { mutate: deleteContent, isPending } = useDeleteContent({
    onSuccess() {
      client.invalidateQueries({ queryKey: ["contents"] })
      toast.success("Content deleted successfully")
    },
  })

  const onDelete = () => {
    deleteContent(content_id)
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <TrashIcon size={16} strokeWidth={2} />
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            content.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction disabled={isPending} onClick={onDelete}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
