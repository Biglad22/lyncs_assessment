import { Pie, PieChart } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

// #region Sample data
type DataType = { name: string, value: number, fill: string }
 

type Props = {
    data:DataType[],
    isAnimationActive?: boolean
}

// #endregion
export default function BalancePieChart({ isAnimationActive = true, data }: Props) {
    return (
        <PieChart style={{ width: '100%', height:'100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
          <Pie
            data={data}
            innerRadius="80%"
            outerRadius="100%"
            // Corner radius is the rounded edge of each pie slice
            cornerRadius="20%"
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            isAnimationActive={isAnimationActive}
          />
          <RechartsDevtools />
        </PieChart>
    )
}