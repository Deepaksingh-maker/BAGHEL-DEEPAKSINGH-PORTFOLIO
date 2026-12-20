'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'

const regressionData = [
  { epoch: 'Epoch 10', loss: 0.72, valLoss: 0.78, r2: 0.45 },
  { epoch: 'Epoch 20', loss: 0.51, valLoss: 0.56, r2: 0.62 },
  { epoch: 'Epoch 30', loss: 0.38, valLoss: 0.42, r2: 0.76 },
  { epoch: 'Epoch 40', loss: 0.27, valLoss: 0.31, r2: 0.84 },
  { epoch: 'Epoch 50', loss: 0.19, valLoss: 0.23, r2: 0.91 },
  { epoch: 'Epoch 60', loss: 0.14, valLoss: 0.18, r2: 0.94 },
]

const classificationData = [
  { metric: 'Precision', YOLO_Mask: 94.2, Baseline_CNN: 82.5 },
  { metric: 'Recall', YOLO_Mask: 92.8, Baseline_CNN: 78.4 },
  { metric: 'F1-Score', YOLO_Mask: 93.5, Baseline_CNN: 80.3 },
  { metric: 'Accuracy', YOLO_Mask: 95.1, Baseline_CNN: 83.2 },
]

export function ModelMonitor() {
  const [mode, setMode] = useState<'REGRESSION' | 'CLASSIFICATION'>('REGRESSION')

  return (
    <div className="spatial-glass rounded-3xl p-6 sm:p-7 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-cyan-400" />
            <h3 className="font-mono text-sm font-bold tracking-wider text-white uppercase">
              MODEL MONITOR
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Experiment Analytics —{' '}
            <span className="text-cyan-400 font-mono tracking-wider font-semibold">
              ILLUSTRATIVE VISUALIZATION
            </span>
          </p>
        </div>

        {/* Toggle Controls */}
        <div className="inline-flex rounded-2xl spatial-glass-light p-1 font-mono text-xs border border-white/10">
          <button
            onClick={() => setMode('REGRESSION')}
            className={`rounded-xl px-4 py-1.5 transition-all font-semibold ${
              mode === 'REGRESSION'
                ? 'spatial-pill-active text-white shadow-[0_2px_12px_rgba(37,99,235,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            REGRESSION
          </button>
          <button
            onClick={() => setMode('CLASSIFICATION')}
            className={`rounded-xl px-4 py-1.5 transition-all font-semibold ${
              mode === 'CLASSIFICATION'
                ? 'spatial-pill-active text-white shadow-[0_2px_12px_rgba(37,99,235,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            CLASSIFICATION
          </button>
        </div>
      </div>

      {/* Recharts Canvas */}
      <div className="mt-6 h-[280px] w-full">
        <AnimatePresence mode="wait">
          {mode === 'REGRESSION' ? (
            <motion.div
              key="reg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={regressionData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="epoch"
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070d1d',
                      borderColor: 'rgba(56, 189, 248, 0.3)',
                      borderRadius: '8px',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: 'monospace', fontSize: '11px', paddingTop: '10px' }} />
                  <Line
                    type="monotone"
                    dataKey="loss"
                    name="Train Loss (MSE)"
                    stroke="#00f0ff"
                    strokeWidth={2.5}
                    dot={{ fill: '#00f0ff', r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="valLoss"
                    name="Val Loss"
                    stroke="#818cf8"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={{ fill: '#818cf8', r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="r2"
                    name="R² Score"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: '#10b981', r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          ) : (
            <motion.div
              key="cls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classificationData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="metric"
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                  />
                  <YAxis
                    stroke="#64748b"
                    domain={[60, 100]}
                    tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070d1d',
                      borderColor: 'rgba(56, 189, 248, 0.3)',
                      borderRadius: '8px',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: 'monospace', fontSize: '11px', paddingTop: '10px' }} />
                  <Bar dataKey="YOLO_Mask" name="YOLO Detection (%)" fill="#00f0ff" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Baseline_CNN" name="Baseline Model (%)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
