import { Link } from '@tanstack/react-router'
import { EllipsisVertical, Eye, Pencil, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { apiService } from '@/services/api-services'
import { TableAction } from '@/types/data-table'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog'
import { RowActionContext } from '@/context/row-action-context'

export default function RowActions({
  id,
  queryKey,
  navigate,
  endpoint,
  actions,
  additionalActions
}: {
  id: string,
  queryKey: string,
  navigate: string,
  endpoint: string,
  actions: TableAction[],
  additionalActions?: ReactNode
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false)
  const [isAlertOpen, setIsAlertOpen] = useState<boolean>(false)

  const queryClient = useQueryClient()

  const {
    mutateAsync: deleteItem,
    isPending
  } = useMutation({
    mutationFn: () => apiService.delete(`${endpoint}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })

      setIsAlertOpen(false)
      setIsDropdownOpen(false)
    }
  })


  const handleDeleteClick = async () => await deleteItem()

  return (
    <RowActionContext.Provider value={{ isDropdownOpen, setIsDropdownOpen }}>
      <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {additionalActions && (
            <>
              {additionalActions}
              <DropdownMenuSeparator />
            </>
          )}
          {actions.includes("view") && (
            <DropdownMenuItem>
              <Link
                className="text-gray-500 flex items-center w-full"
                to={`${navigate}/$id`}
                params={{ id }}
              >
                <Eye className="size-4 mr-2.5" />
                Detail
              </Link>
            </DropdownMenuItem>
          )}
          {actions.includes("edit") && (
            <DropdownMenuItem>
              <Link
                className="text-yellow-500 flex items-center w-full"
                to={`${navigate}/$id/ubah`}
                params={{ id }}
              >
                <Pencil className="size-4 mr-2.5" />
                Ubah
              </Link>
            </DropdownMenuItem>
          )}
          {actions.includes("delete") && (
            <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
              <AlertDialogTrigger className="w-full">
                <DropdownMenuItem onSelect={(e) => e.preventDefault()} asChild>
                  <div className="text-destructive flex items-center rounded-sm focus:text-destructive">
                    <Trash2 className="size-4 mr-0.5"/>
                    Hapus
                  </div>
                </DropdownMenuItem>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Apakah anda yakin?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Tindakan ini akan menghapus data secara permanen.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Tidak</AlertDialogCancel>
                  <Button
                    variant="destructive"
                    onClick={handleDeleteClick}
                    disabled={isPending}
                  >
                    Yakin
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </RowActionContext.Provider>
  )
}