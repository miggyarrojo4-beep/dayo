import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SearchBar } from "./SearchBar"
import { FilterPanel } from "./FilterPanel"
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination"
import { cn } from "@/lib/utils"

interface Column {
  header: string
  accessorKey: string
  cell?: (item: any) => React.ReactNode
}

interface DataTableProps {
  columns: Column[]
  data: any[]
  searchPlaceholder?: string
  filterOptions?: { label: string, key: string, items: string[] }[]
  className?: string
  onRowClick?: (item: any) => void
}

export function DataTable({
  columns,
  data,
  searchPlaceholder,
  filterOptions,
  className,
  onRowClick
}: DataTableProps) {
  const [search, setSearch] = React.useState("")
  const [selectedFilters, setSelectedFilters] = React.useState<Record<string, string[]>>({})
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 10

  const handleFilterChange = (key: string, item: string) => {
    setSelectedFilters(prev => {
      const current = prev[key] || []
      const next = current.includes(item) 
        ? current.filter(i => i !== item)
        : [...current, item]
      return { ...prev, [key]: next }
    })
  }

  const filteredData = data.filter((item: any) => {
    // Search
    const searchMatch = Object.values(item).some(
      val => String(val).toLowerCase().includes(search.toLowerCase())
    )
    
    // Filters
    const filterMatch = Object.entries(selectedFilters).every(([key, values]) => {
      const v = values as string[]
      if (!v || v.length === 0) return true
      return v.includes(String(item[key]))
    })

    return searchMatch && filterMatch
  })

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {searchPlaceholder && (
          <SearchBar 
            value={search} 
            onChange={setSearch} 
            placeholder={searchPlaceholder} 
            onClear={() => setSearch("")}
          />
        )}
        
        {filterOptions && (
          <FilterPanel 
            options={filterOptions}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onReset={() => setSelectedFilters({})}
          />
        )}
      </div>

      <div className="bg-card rounded-[32px] border border-muted/20 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-muted/30">
              {columns.map((col) => (
                <TableHead key={col.accessorKey} className="h-14 px-6 font-black uppercase tracking-widest text-[10px] text-muted-foreground">
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, idx) => (
                <TableRow 
                  key={idx} 
                  onClick={() => onRowClick?.(item)}
                  className={cn(
                    "group border-muted/10 h-20 transition-colors",
                    onRowClick && "cursor-pointer hover:bg-muted/20"
                  )}
                >
                  {columns.map((col) => (
                    <TableCell key={col.accessorKey} className="px-6 font-bold">
                      {col.cell ? col.cell(item) : item[col.accessorKey]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-32 text-center text-muted-foreground font-bold">
                  No records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination className="justify-end">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                href="#" 
                onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.max(1, p - 1)) }}
                className={cn("rounded-xl h-10 px-4", currentPage === 1 && "pointer-events-none opacity-50")}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink 
                  href="#" 
                  isActive={currentPage === i + 1}
                  onClick={(e) => { e.preventDefault(); setCurrentPage(i + 1) }}
                  className="rounded-xl w-10 h-10 font-bold"
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext 
                href="#" 
                onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.min(totalPages, p + 1)) }}
                className={cn("rounded-xl h-10 px-4", currentPage === totalPages && "pointer-events-none opacity-50")}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}
