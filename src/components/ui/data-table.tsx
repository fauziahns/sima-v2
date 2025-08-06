import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  
  const invoices = [
    {
      invoice: "Suradi Pradana",
      paymentStatus: "6.690",    
    },
    {
      invoice: "Al-giffary Zacky Awaly",
      paymentStatus: "5389",
    },
    {
      invoice: "Muhammad Robby Kurniadi",
      paymentStatus: "5389",
    },
    {
      invoice: "Akhmad Nur Hafids",
      paymentStatus: "5389",
    },

  ]
  
  export function DataTable() {
    return (
      <Table className="">
        <TableCaption>Sistem Informasi Manajemen Aset</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="">Surveyor</TableHead>
            <TableHead>Total Data Pelanggan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium text-left">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }
  