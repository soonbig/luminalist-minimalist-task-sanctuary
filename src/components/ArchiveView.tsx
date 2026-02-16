import React from 'react';
import { useTaskStore } from '@/store/useTaskStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { format, subDays, isSameDay, startOfDay } from 'date-fns';
import { CheckCircle2, Trophy, Clock } from 'lucide-react';
export function ArchiveView() {
  const tasks = useTaskStore((s) => s.tasks);
  const completedTasks = tasks.filter(t => t.completed && t.completedAt);
  // Productivity Calculation
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(startOfDay(new Date()), i)).reverse();
  const chartData = last7Days.map(date => {
    const count = completedTasks.filter(t => t.completedAt && isSameDay(new Date(t.completedAt), date)).length;
    return {
      date: format(date, 'MMM dd'),
      count
    };
  });
  const totalCompleted = completedTasks.length;
  const thisWeekCount = chartData.reduce((acc, curr) => acc + curr.count, 0);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-display font-bold text-foreground">Insights</h1>
          <p className="text-muted-foreground">Your productivity journey at a glance.</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass border-0 shadow-soft overflow-hidden relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Harvested</CardTitle>
              <Trophy className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalCompleted}</div>
              <p className="text-xs text-muted-foreground mt-1">Lifetime tasks completed</p>
            </CardContent>
          </Card>
          <Card className="glass border-0 shadow-soft overflow-hidden relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">This Week</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{thisWeekCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Last 7 days of focus</p>
            </CardContent>
          </Card>
          <Card className="glass border-0 shadow-soft overflow-hidden relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Streak</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">--</div>
              <p className="text-xs text-muted-foreground mt-1">Consistency tracking soon</p>
            </CardContent>
          </Card>
        </div>
        <Card className="glass border-0 shadow-soft p-6">
          <CardHeader className="px-0">
            <CardTitle className="text-lg font-semibold">Activity Trend</CardTitle>
          </CardHeader>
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
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} 
                  allowDecimals={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '12px'
                  }}
                  itemStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}