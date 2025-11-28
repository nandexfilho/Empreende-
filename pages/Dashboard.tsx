import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Week 1', users: 400 },
  { name: 'Week 2', users: 300 },
  { name: 'Week 3', users: 600 },
  { name: 'Week 4', users: 800 },
  { name: 'Week 5', users: 700 },
  { name: 'Week 6', users: 1100 },
];

const pieData = [
  { name: 'Concluído', value: 75 },
  { name: 'Restante', value: 25 },
];

const COLORS = ['#137fec', '#e5e7eb'];

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white text-3xl font-bold mb-2">Olá, Carlos!</h1>
        <p className="text-gray-500 dark:text-gray-400">Aqui está um resumo do seu progresso.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Receita Mensal" value="R$ 12.500" trend="+5.4%" isPositive={true} />
        <StatCard title="Novos Clientes" value="84" trend="+10%" isPositive={true} />
        <StatCard title="Taxa de Churn" value="4.2%" trend="-0.5%" isPositive={false} reverseColor />
        <StatCard title="Usuários Ativos" value="1.200" trend="+2.1%" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-gray-900 dark:text-white text-lg font-bold mb-6">Crescimento de Usuários - Últimos 30 dias</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#137fec" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#137fec" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip />
                  <Area type="monotone" dataKey="users" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tasks List */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-gray-900 dark:text-white text-xl font-bold">Minhas Tarefas</h2>
              <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition">
                <span className="material-symbols-outlined text-sm">add</span>
                Adicionar Tarefa
              </button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-2">
              <TaskItem text="Finalizar relatório de vendas trimestral" tag="Hoje" tagColor="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" />
              <TaskItem text="Agendar reunião com equipe de marketing" tag="Amanhã" tagColor="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" />
              <TaskItem text="Revisar proposta do novo fornecedor" tag="3 dias" tagColor="bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400" />
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="flex flex-col gap-8">
          {/* Progress Donut */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col items-center">
            <h3 className="text-gray-900 dark:text-white text-lg font-bold mb-4 w-full text-left">Progresso do Projeto</h3>
            <div className="relative w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">75%</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">Concluído</span>
              </div>
            </div>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">Próximo marco: <span className="font-semibold text-gray-900 dark:text-white">Lançamento Beta</span></p>
          </div>

          {/* Activity Feed */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <h3 className="text-gray-900 dark:text-white text-lg font-bold mb-4">Atividade Recente</h3>
            <div className="flex flex-col gap-4">
              <ActivityItem icon="celebration" color="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" title='Marco "MVP" alcançado!' time="Há 2 horas" />
              <ActivityItem icon="group" color="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" title="Nova mentoria agendada" time="Ontem" />
              <ActivityItem icon="receipt_long" color="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" title="Fatura #123 está vencendo" time="Há 2 dias" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{title: string; value: string; trend: string; isPositive: boolean; reverseColor?: boolean}> = ({ title, value, trend, isPositive, reverseColor }) => {
  let trendColor = isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  if (reverseColor) { // E.g. Churn going down is good (green), but usually down is red. Logic tweak if needed.
      // If isPositive is false (negative number), but we want it to be "good", we'd pass isPositive=false but visually handle it.
      // The design shows Churn -0.5% in red. I'll stick to visual match.
      trendColor = 'text-red-600 dark:text-red-400';
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">{title}</p>
      <p className="text-gray-900 dark:text-white text-3xl font-bold mb-2">{value}</p>
      <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
        <span className="material-symbols-outlined text-base">{isPositive ? 'arrow_upward' : 'arrow_downward'}</span>
        {trend}
      </div>
    </div>
  );
};

const TaskItem: React.FC<{text: string; tag: string; tagColor: string}> = ({ text, tag, tagColor }) => (
  <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">radio_button_unchecked</span>
      <p className="text-gray-800 dark:text-gray-200 text-sm font-medium">{text}</p>
    </div>
    <div className="flex items-center gap-4">
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${tagColor}`}>{tag}</span>
      <span className="material-symbols-outlined text-gray-400 cursor-pointer hover:text-gray-600">more_vert</span>
    </div>
  </div>
);

const ActivityItem: React.FC<{icon: string; color: string; title: string; time: string}> = ({ icon, color, title, time }) => (
  <div className="flex items-start gap-3">
    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${color} shrink-0`}>
      <span className="material-symbols-outlined text-sm">{icon}</span>
    </div>
    <div>
      <p className="text-sm font-medium text-gray-900 dark:text-white">{title}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400">{time}</p>
    </div>
  </div>
);

export default Dashboard;