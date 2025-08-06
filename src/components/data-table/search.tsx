import { Input } from '@/components/ui/input.tsx'
import { Table } from '@tanstack/react-table'
import { useEffect, useState } from 'react'
import useDebounce from '@/hooks/use-debounce'

interface DataTableSearchProps<TData> {
  table: Table<TData>,
  onSearch?: (value: string) => void
}

export default function DataTableSearch<TData>({ table, onSearch }: DataTableSearchProps<TData>) {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedSearch);
    } else {
      table.setGlobalFilter(debouncedSearch)
    }
  }, [debouncedSearch, table, onSearch])

  return (
    <div className="w-full max-w-sm">
      <Input
        placeholder="Cari..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full"
      />
    </div>
  )
}