import { IconCheck, IconX } from "@tabler/icons-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { comparisonRows } from "@/data/compare-data"
import { cn } from "@/lib/utils"

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <IconCheck className="h-4 w-4 text-primary mx-auto" />
  if (value === false) return <IconX className="h-4 w-4 text-muted-foreground mx-auto" />
  return <span className="text-sm text-foreground">{value}</span>
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-40">Feature</TableHead>
            <TableHead className={cn("text-center bg-primary/5 border-x-2 border-x-primary font-semibold text-foreground")}>
              MotiqIcons
            </TableHead>
            <TableHead className="text-center text-muted-foreground">Lucide</TableHead>
            <TableHead className="text-center text-muted-foreground">Heroicons</TableHead>
            <TableHead className="text-center text-muted-foreground">Phosphor</TableHead>
            <TableHead className="text-center text-muted-foreground">React Icons</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comparisonRows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium text-foreground">{row.name}</TableCell>
              <TableCell className="text-center bg-primary/5 border-x-2 border-x-primary">
                <Cell value={row.motiqicons} />
              </TableCell>
              <TableCell className="text-center"><Cell value={row.lucide} /></TableCell>
              <TableCell className="text-center"><Cell value={row.heroicons} /></TableCell>
              <TableCell className="text-center"><Cell value={row.phosphor} /></TableCell>
              <TableCell className="text-center"><Cell value={row.reactIcons} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
