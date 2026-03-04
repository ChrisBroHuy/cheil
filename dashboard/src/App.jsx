import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Dot
} from "recharts"
import { Download, LayoutDashboard, LogOut } from "lucide-react"

const RAW = [
  {Workplace:"Datart Praha",Device:"Mobile",Week:1,Price:100},
  {Workplace:"Datart Praha",Device:"Mobile",Week:2,Price:90},
  {Workplace:"Datart Praha",Device:"Mobile",Week:3,Price:110},
  {Workplace:"Datart Praha",Device:"Mobile",Week:4,Price:100},
  {Workplace:"Datart Praha",Device:"Mobile",Week:5,Price:95},
  {Workplace:"Datart Praha",Device:"Tablet",Week:1,Price:150},
  {Workplace:"Datart Praha",Device:"Tablet",Week:2,Price:155},
  {Workplace:"Datart Praha",Device:"Tablet",Week:3,Price:145},
  {Workplace:"Datart Praha",Device:"Tablet",Week:4,Price:165},
  {Workplace:"Datart Praha",Device:"Tablet",Week:5,Price:155},
  {Workplace:"Datart Praha",Device:"Headphone",Week:1,Price:200},
  {Workplace:"Datart Praha",Device:"Headphone",Week:2,Price:210},
  {Workplace:"Datart Praha",Device:"Headphone",Week:3,Price:205},
  {Workplace:"Datart Praha",Device:"Headphone",Week:4,Price:220},
  {Workplace:"Datart Praha",Device:"Headphone",Week:5,Price:195},
  {Workplace:"Alza Brno",Device:"Mobile",Week:1,Price:90},
  {Workplace:"Alza Brno",Device:"Mobile",Week:2,Price:80},
  {Workplace:"Alza Brno",Device:"Mobile",Week:3,Price:100},
  {Workplace:"Alza Brno",Device:"Mobile",Week:4,Price:105},
  {Workplace:"Alza Brno",Device:"Mobile",Week:5,Price:110},
  {Workplace:"Alza Brno",Device:"Tablet",Week:1,Price:155},
  {Workplace:"Alza Brno",Device:"Tablet",Week:2,Price:140},
  {Workplace:"Alza Brno",Device:"Tablet",Week:3,Price:150},
  {Workplace:"Alza Brno",Device:"Tablet",Week:4,Price:165},
  {Workplace:"Alza Brno",Device:"Tablet",Week:5,Price:155},
  {Workplace:"Alza Brno",Device:"Headphone",Week:1,Price:205},
  {Workplace:"Alza Brno",Device:"Headphone",Week:2,Price:220},
  {Workplace:"Alza Brno",Device:"Headphone",Week:3,Price:195},
  {Workplace:"Alza Brno",Device:"Headphone",Week:4,Price:190},
  {Workplace:"Alza Brno",Device:"Headphone",Week:5,Price:205},
  {Workplace:"Nay Bratislava",Device:"Mobile",Week:1,Price:75},
  {Workplace:"Nay Bratislava",Device:"Mobile",Week:2,Price:90},
  {Workplace:"Nay Bratislava",Device:"Mobile",Week:3,Price:95},
  {Workplace:"Nay Bratislava",Device:"Mobile",Week:4,Price:110},
  {Workplace:"Nay Bratislava",Device:"Mobile",Week:5,Price:105},
  {Workplace:"Nay Bratislava",Device:"Tablet",Week:1,Price:145},
  {Workplace:"Nay Bratislava",Device:"Tablet",Week:2,Price:155},
  {Workplace:"Nay Bratislava",Device:"Tablet",Week:3,Price:165},
  {Workplace:"Nay Bratislava",Device:"Tablet",Week:4,Price:155},
  {Workplace:"Nay Bratislava",Device:"Tablet",Week:5,Price:145},
  {Workplace:"Nay Bratislava",Device:"Headphone",Week:1,Price:205},
  {Workplace:"Nay Bratislava",Device:"Headphone",Week:2,Price:210},
  {Workplace:"Nay Bratislava",Device:"Headphone",Week:3,Price:220},
  {Workplace:"Nay Bratislava",Device:"Headphone",Week:4,Price:230},
  {Workplace:"Nay Bratislava",Device:"Headphone",Week:5,Price:195},
]

const WORKPLACES = ["Datart Praha", "Alza Brno", "Nay Bratislava"]
const DEVICES    = ["Mobile", "Tablet", "Headphone"]
const WEEKS      = [1, 2, 3, 4, 5]
const WP_COLORS  = { "Datart Praha": "#2563eb", "Alza Brno": "#0ea5e9", "Nay Bratislava": "#374151" }
const DEVICE_VARIANT = { Mobile: "default", Tablet: "secondary", Headphone: "outline" }

function FilterGroup({ title, items, active, onToggle }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{title}</p>
      {items.map(item => (
        <div key={item} className="flex items-center gap-2 py-1">
          <Checkbox
            id={`${title}-${item}`}
            checked={active.has(item)}
            onCheckedChange={() => onToggle(item)}
          />
          <Label htmlFor={`${title}-${item}`} className="cursor-pointer font-normal text-sm">
            {title === "Week" ? `Week ${item}` : item}
          </Label>
        </div>
      ))}
    </div>
  )
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username === "michal" && password === "michal123") {
      setError("")
      onLogin(username)
    } else {
      setError("Incorrect username or password.")
    }
  }

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-primary rounded-lg p-1.5">
              <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-base">Analytics</span>
          </div>
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function App() {
  const [user, setUser]                 = useState(null)
  const [activeWP, setActiveWP]         = useState(new Set(WORKPLACES))
  const [activeDevices, setActiveDevices] = useState(new Set(DEVICES))
  const [activeWeeks, setActiveWeeks]   = useState(new Set(WEEKS))

  const toggle = (setter) => (val) =>
    setter(prev => {
      const next = new Set(prev)
      next.has(val) ? next.delete(val) : next.add(val)
      return next
    })

  const resetFilters = () => {
    setActiveWP(new Set(WORKPLACES))
    setActiveDevices(new Set(DEVICES))
    setActiveWeeks(new Set(WEEKS))
  }

  const filtered = useMemo(() =>
    RAW.filter(d => activeWP.has(d.Workplace) && activeDevices.has(d.Device) && activeWeeks.has(d.Week)),
    [activeWP, activeDevices, activeWeeks]
  )

  const kpis = useMemo(() => {
    const prices = filtered.map(d => d.Price)
    return {
      avg:   prices.length ? (prices.reduce((a,b)=>a+b,0)/prices.length).toFixed(1) : "—",
      min:   prices.length ? Math.min(...prices) : "—",
      max:   prices.length ? Math.max(...prices) : "—",
      count: prices.length,
    }
  }, [filtered])

  // Build chart data: one row per week, each workplace as a key
  const chartData = useMemo(() => {
    return WEEKS.filter(w => activeWeeks.has(w)).map(w => {
      const row = { week: `Week ${w}` }
      WORKPLACES.filter(wp => activeWP.has(wp)).forEach(wp => {
        const rows = filtered.filter(d => d.Workplace === wp && d.Week === w)
        row[wp] = rows.length ? +(rows.reduce((s,d)=>s+d.Price,0)/rows.length).toFixed(1) : null
      })
      return row
    })
  }, [filtered, activeWP, activeWeeks])

  const downloadCSV = () => {
    const csv = "Workplace,Device,Week,Price\n" +
      filtered.map(d => `${d.Workplace},${d.Device},${d.Week},${d.Price}`).join("\n")
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
    a.download = "filtered_data.csv"
    a.click()
  }

  if (!user) return <LoginPage onLogin={setUser} />

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Topbar */}
      <header className="h-14 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5">
            <LayoutDashboard className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm">Analytics</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
              {user[0].toUpperCase()}
            </div>
            <span className="text-sm text-muted-foreground">{user}</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => setUser(null)}>
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </Button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-56 border-r bg-card p-4 space-y-5 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
          <FilterGroup title="Workplace" items={WORKPLACES} active={activeWP}      onToggle={toggle(setActiveWP)} />
          <Separator />
          <FilterGroup title="Device"    items={DEVICES}    active={activeDevices} onToggle={toggle(setActiveDevices)} />
          <Separator />
          <FilterGroup title="Week"      items={WEEKS}      active={activeWeeks}   onToggle={toggle(setActiveWeeks)} />
          <Separator />
          <Button variant="outline" size="sm" className="w-full" onClick={resetFilters}>
            Reset filters
          </Button>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 space-y-5 overflow-auto">
          {/* Header */}
          <div>
            <h1 className="text-xl font-bold">Price Analytics Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-primary">{filtered.length}</span> records
            </p>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="border-primary/30 bg-primary text-primary-foreground">
              <CardHeader className="pb-2 pt-4 px-5">
                <CardDescription className="text-primary-foreground/70 text-xs">Average Price</CardDescription>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <p className="text-2xl font-bold">{kpis.avg !== "—" ? `$${kpis.avg}` : "—"}</p>
              </CardContent>
            </Card>
            {[
              { label: "Min Price",  val: kpis.min },
              { label: "Max Price",  val: kpis.max },
              { label: "Records",    val: kpis.count, noSign: true },
            ].map(({ label, val, noSign }) => (
              <Card key={label}>
                <CardHeader className="pb-2 pt-4 px-5">
                  <CardDescription className="text-xs">{label}</CardDescription>
                </CardHeader>
                <CardContent className="px-5 pb-4">
                  <p className="text-2xl font-bold">
                    {val === "—" ? "—" : noSign ? val : `$${val}`}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Line Chart */}
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base">Average Price by Week</CardTitle>
                <CardDescription>Per workplace · line chart with markers</CardDescription>
              </div>
              <Badge variant="secondary">Line Chart</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tickFormatter={v => `$${v}`} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      fontSize: 13,
                    }}
                    formatter={(val, name) => [`$${val}`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {WORKPLACES.filter(wp => activeWP.has(wp)).map(wp => (
                    <Line
                      key={wp}
                      type="monotone"
                      dataKey={wp}
                      stroke={WP_COLORS[wp]}
                      strokeWidth={2.5}
                      dot={{ r: 5, fill: WP_COLORS[wp], stroke: "#fff", strokeWidth: 2 }}
                      activeDot={{ r: 7 }}
                      connectNulls
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Table */}
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base">Data Table</CardTitle>
                <CardDescription>{filtered.length} rows</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={downloadCSV}>
                <Download className="h-3.5 w-3.5" />
                Download CSV
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground text-sm py-10">No records match the current filters.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Workplace</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Week</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((d, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{d.Workplace}</TableCell>
                        <TableCell>
                          <Badge variant={DEVICE_VARIANT[d.Device]}>{d.Device}</Badge>
                        </TableCell>
                        <TableCell>Week {d.Week}</TableCell>
                        <TableCell className="text-right font-semibold">${d.Price}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
