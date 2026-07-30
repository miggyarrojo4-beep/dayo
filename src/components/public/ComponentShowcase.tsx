import * as React from "react"
import { 
  Navbar, 
  Footer, 
  StatsCard, 
  ReservationCard, 
  PaymentCard, 
  DatePicker, 
  TimePicker, 
  SearchBar, 
  FilterPanel, 
  ConfirmationDialog, 
  CardSkeleton,
  Modal,
  Chart,
  DataTable
} from "@/components/shared"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  DollarSign, 
  Calendar as CalendarIcon, 
  Activity,
  Plus,
  Trash2,
  ExternalLink
} from "lucide-react"
import { toast } from "sonner"
import { motion } from "motion/react"

export const ComponentShowcase = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [time, setTime] = React.useState("09:00")
  const [search, setSearch] = React.useState("")
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = React.useState(false)

  const chartData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 600 },
    { name: 'Thu', value: 800 },
    { name: 'Fri', value: 500 },
    { name: 'Sat', value: 900 },
    { name: 'Sun', value: 700 },
  ]

  const tableColumns = [
    { header: "Court Name", accessorKey: "name" },
    { header: "Type", accessorKey: "type", cell: (item: any) => <Badge variant="outline" className="rounded-full">{item.type}</Badge> },
    { header: "Status", accessorKey: "status", cell: (item: any) => (
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        {item.status}
      </div>
    )},
    { header: "Price", accessorKey: "price", cell: (item: any) => `₱${item.price}` }
  ]

  const tableData = [
    { name: "Arena Alpha", type: "Indoor", status: "Available", price: 450 },
    { name: "Arena Beta", type: "Indoor", status: "Booked", price: 500 },
    { name: "Arena Gamma", type: "Outdoor", status: "Available", price: 350 },
    { name: "Arena Delta", type: "Outdoor", status: "Maintenance", price: 400 },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <div className="pt-40 pb-40 max-w-7xl mx-auto px-8 space-y-32">
        {/* Hero Section */}
        <div className="space-y-6 max-w-3xl">
          <Badge className="bg-primary/10 text-primary border-none font-black px-4 py-2 uppercase tracking-[0.2em] text-xs">Component Library v1.0</Badge>
          <h1 className="text-7xl font-black tracking-tighter leading-none">THE DESIGN SYSTEM</h1>
          <p className="text-2xl text-muted-foreground font-medium">A professional-grade, highly modular UI library built for Dayo's Sports Club. Responsive, accessible, and dark-mode ready.</p>
        </div>

        {/* Buttons & Badges */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground">01 • Buttons & Controls</h2>
            <div className="h-px bg-muted w-full" />
          </div>
          <div className="flex flex-wrap gap-6 items-center">
            <Button className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all">Primary Action</Button>
            <Button variant="secondary" className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest">Secondary</Button>
            <Button variant="outline" className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest border-2">Outline Border</Button>
            <Button variant="ghost" className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest">Ghost Link</Button>
            <Button variant="destructive" className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-rose-500/20">Destructive</Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Badge className="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 rounded-full px-4 py-1.5 font-black uppercase tracking-widest text-[10px]">Active</Badge>
            <Badge variant="secondary" className="rounded-full px-4 py-1.5 font-black uppercase tracking-widest text-[10px]">Pending</Badge>
            <Badge variant="outline" className="rounded-full px-4 py-1.5 font-black uppercase tracking-widest text-[10px] border-2">Draft</Badge>
          </div>
        </section>

        {/* Data Display */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground">02 • Data Display & Cards</h2>
            <div className="h-px bg-muted w-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatsCard 
              title="Active Members" 
              value="1,284" 
              icon={Users} 
              trend={{ value: 12.5, isPositive: true }} 
              description="New members this month"
            />
            <StatsCard 
              title="Revenue" 
              value="₱142.5k" 
              icon={DollarSign} 
              trend={{ value: 3.2, isPositive: true }} 
              description="Gross revenue Q3"
            />
            <StatsCard 
              title="Reservations" 
              value="482" 
              icon={CalendarIcon} 
              trend={{ value: 8.1, isPositive: false }} 
              description="Total bookings made"
            />
            <StatsCard 
              title="Avg. Activity" 
              value="4.2h" 
              icon={Activity} 
              description="Daily court usage"
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8">
            <ReservationCard 
              reservation={{
                id: "res_9123",
                courtName: "Elite Indoor Arena",
                date: new Date().toISOString(),
                startTime: "10:00",
                endTime: "11:00",
                status: 'confirmed',
                price: 450
              }}
              onClick={() => toast.success("Reservation details opened")}
            />
            <PaymentCard 
              payment={{
                id: "pay_8123",
                amount: 450,
                method: "GCash",
                status: 'verified',
                date: new Date().toISOString(),
                referenceNo: "123-456-789"
              }}
            />
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground">03 • Inputs & Pickers</h2>
            <div className="h-px bg-muted w-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Date Picker</label>
              <DatePicker date={date} setDate={setDate} />
            </div>
            <div className="space-y-4 md:col-span-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Search Bar</label>
              <SearchBar value={search} onChange={setSearch} placeholder="Search courts, athletes, or reference numbers..." />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Time Slot Selection</label>
            <TimePicker selectedTime={time} onChange={setTime} />
          </div>
        </section>

        {/* Feedback */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground">04 • Modals & Feedback</h2>
            <div className="h-px bg-muted w-full" />
          </div>
          <div className="flex flex-wrap gap-6">
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="h-14 rounded-2xl font-black bg-emerald-500 text-white hover:bg-emerald-600 shadow-xl shadow-emerald-500/20"
            >
              Open Large Modal
            </Button>
            <Button 
              variant="outline"
              onClick={() => setIsConfirmOpen(true)}
              className="h-14 rounded-2xl font-black border-rose-500 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
            >
              Open Confirm Dialog
            </Button>
            <Button 
              variant="secondary"
              onClick={() => toast.info("System notification: Maintenance scheduled for Sunday at 2 AM.")}
              className="h-14 rounded-2xl font-black"
            >
              Trigger Toast
            </Button>
          </div>

          <Modal 
            isOpen={isModalOpen} 
            onOpenChange={setIsModalOpen}
            title="SYSTEM CONFIGURATION"
            description="Configure the global parameters for the club management system."
            footer={
              <>
                <Button variant="ghost" onClick={() => setIsModalOpen(false)} className="font-black">Cancel</Button>
                <Button onClick={() => { toast.success("Configuration saved"); setIsModalOpen(false); }} className="px-8 rounded-xl font-black">Save Changes</Button>
              </>
            }
          >
            <div className="space-y-8 py-4">
              <div className="p-6 bg-muted/50 rounded-3xl border border-muted flex items-center justify-between">
                <div>
                  <h4 className="font-black text-xl">Auto-Verification</h4>
                  <p className="text-muted-foreground font-medium">Automatically verify GCash payments below ₱1,000.</p>
                </div>
                <div className="w-14 h-8 bg-primary rounded-full relative p-1 cursor-pointer">
                  <div className="w-6 h-6 bg-white rounded-full ml-auto" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-muted/50 rounded-3xl border border-muted space-y-2">
                  <Plus className="w-6 h-6 text-primary" />
                  <p className="font-black">Add Staff</p>
                </div>
                <div className="p-6 bg-muted/50 rounded-3xl border border-muted space-y-2">
                  <Trash2 className="w-6 h-6 text-rose-500" />
                  <p className="font-black text-rose-500">Purge Data</p>
                </div>
              </div>
            </div>
          </Modal>

          <ConfirmationDialog 
            isOpen={isConfirmOpen}
            onOpenChange={setIsConfirmOpen}
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete your reservation history and remove your data from our servers."
            confirmText="Yes, delete everything"
            variant="destructive"
            onConfirm={() => { toast.error("Data successfully purged."); setIsConfirmOpen(false); }}
          />
        </section>

        {/* Charts & Tables */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground">05 • Complex Components</h2>
            <div className="h-px bg-muted w-full" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-black tracking-tight">Activity Analysis</h3>
              <div className="bg-card p-8 rounded-[40px] border border-muted/20 shadow-sm">
                <Chart type="area" data={chartData} dataKey="value" categoryKey="name" height={350} />
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-black tracking-tight">System Skeletons</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <CardSkeleton />
                <div className="space-y-6">
                  <StatsCard title="Real Stats" value="94.2%" icon={Activity} />
                  <div className="p-6 bg-card rounded-[32px] space-y-4">
                    <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} className="h-4 bg-muted rounded-full w-full" />
                    <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.2 }} className="h-4 bg-muted rounded-full w-3/4" />
                    <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: 0.4 }} className="h-4 bg-muted rounded-full w-1/2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6 pt-12">
            <h3 className="text-2xl font-black tracking-tight">Dynamic Data Table</h3>
            <DataTable 
              columns={tableColumns} 
              data={tableData} 
              searchPlaceholder="Search court registry..."
              filterOptions={[
                { label: "Type", key: "type", items: ["Indoor", "Outdoor"] },
                { label: "Status", key: "status", items: ["Available", "Booked", "Maintenance"] }
              ]}
              onRowClick={(item) => toast.info(`Selected ${item.name}`)}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
