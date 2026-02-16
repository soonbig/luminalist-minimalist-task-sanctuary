import React from 'react';
import { useTaskStore, Category } from '@/store/useTaskStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { format, subDays, isSameDay, startOfDay, differenceInMinutes } from 'date-fns';
import { CheckCircle2, Trophy, Clock, Target } from 'lucide-react';
const COLORS = ['#6366F1', '#A855F7', '#EC4899', '#10B981'];
export function ArchiveView() {
  const tasks = useTaskStore((s) => s.tasks);
  const completedTasks = tasks.filter(t => t.completed && t.completedAt);
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(startOfDay(new Date()), i)).reverse();
  const chartData = last7Days.map(date => ({
    date: format(date, 'MMM dd'),
    count: completedTasks.filter(t => isSameDay(new Date(t.completedAt!), date)).length
  }));
  const categoryStats = completedTasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const pieData = Object.entries(categoryStats).map(([name, value]) => ({ name, value }));
  const totalCompleted = completedTasks.length;
  const estimatedFocusTime = completedTasks.length * 25; // Estimate 25m per task
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-10">
        <header className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-foreground">Insights</h1>
          <p className="text-muted-foreground text-lg">Retrospective of your productivity flow.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Harvested" value={totalCompleted} sub="Lifetime tasks" icon={Trophy} />
          <StatCard title="Est. Focus Time" value={`${Math.round(estimatedFocusTime / 60)}h`} sub="Productive hours" icon={Clock} />
          <StatCard title="This Week" value={chartData.reduce((a, b) => a + b.count, 0)} sub="Completed items" icon={CheckCircle2} />
          <StatCard title="Active Days" value={chartData.filter(d => d.count > 0).length} sub="Persistence streak" icon={Target} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass border-0 p-6">
            <CardHeader className="px-0"><CardTitle className="text-lg">Velocity History</CardTitle></CardHeader>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} allowDecimals={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={3} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card className="glass border-0 p-6">
            <CardHeader className="px-0"><CardTitle className="text-lg">Category Split</CardTitle></CardHeader>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-4 justify-center mt-2">
                {pieData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
function StatCard({ title, value, sub, icon: Icon }: any) {
  return (
    <Card className="glass border-0 shadow-soft overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</p>
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <p className="text-xs text-muted-foreground/60">{sub}</p>
      </CardContent>
    </Card>
  );
}