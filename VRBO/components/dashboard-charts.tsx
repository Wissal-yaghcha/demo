"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"

export function DashboardCharts() {
  const recharges = useAppStore((s) => s.recharges)

  // Build category data
  const categoryMap: Record<string, { count: number; revenue: number }> = {}
  for (const r of recharges) {
    if (!categoryMap[r.categorie]) {
      categoryMap[r.categorie] = { count: 0, revenue: 0 }
    }
    categoryMap[r.categorie].count++
    categoryMap[r.categorie].revenue += r.tarif
  }

  const barData = Object.entries(categoryMap).map(([name, data]) => ({
    name,
    count: data.count,
    revenue: data.revenue,
  }))

  const actives = recharges.filter((r) => r.visibilite.enVente).length
  const expirees = recharges.length - actives

  const donutData = [
    { name: "Actives", value: actives },
    { name: "Expirees", value: expirees },
  ]

  const COLORS = ["hsl(22, 95%, 55%)", "hsl(0, 0%, 80%)"]

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Recharges par categorie</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(0, 0%, 45%)" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(0, 0%, 45%)" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid hsl(0, 0%, 89%)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  backgroundColor: "hsl(0, 0%, 100%)",
                }}
              />
              <Bar dataKey="count" name="Nombre" fill="hsl(22, 95%, 55%)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="revenue" name="Revenus (DA)" fill="hsl(22, 80%, 70%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Repartition des offres</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={4}
                dataKey="value"
                strokeWidth={0}
              >
                {donutData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid hsl(0, 0%, 89%)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  backgroundColor: "hsl(0, 0%, 100%)",
                }}
              />
              <Legend
                verticalAlign="bottom"
                formatter={(value: string) => (
                  <span style={{ color: "hsl(0, 0%, 25%)", fontSize: "13px" }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
