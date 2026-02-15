import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from 'recharts';

type SentimentCounts = {
  positive: number;
  neutral: number;
  negative: number;
};

export const SentimentCharts = ({
  sentimentCounts,
}: {
  sentimentCounts: SentimentCounts;
}) => {
  const pieData = [
    { name: 'Positive', value: sentimentCounts.positive },
    { name: 'Neutral', value: sentimentCounts.neutral },
    { name: 'Negative', value: sentimentCounts.negative },
  ];

  const COLORS = ['#00C49F', '#FFBB28', '#FF4444'];
  const BAR_COLORS: Record<string, string> = {
    Positive: '#00C49F',
    Neutral: '#FFBB28',
    Negative: '#FF4444',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Pie Chart */}
      <div className="bg-[#1a1a1d] p-6 rounded-xl">
        <h2 className="text-lg font-semibold mb-4">Sentiment Overview</h2>
        <div className="w-full h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} outerRadius={100} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-[#1a1a1d] p-6 rounded-xl">
        <h2 className="text-lg font-semibold mb-4">Sentiment Breakdown</h2>
        <div className="w-full h-64">
          <ResponsiveContainer>
            <BarChart data={pieData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={BAR_COLORS[entry.name]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
