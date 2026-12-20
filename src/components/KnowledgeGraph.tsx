'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Network, X, ArrowUpRight, Cpu, Zap, Sparkles } from 'lucide-react'
import { graphNodes, graphEdges, type GraphNode } from '../data/knowledgeGraph'

export function KnowledgeGraph() {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="knowledge" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-content px-5 md:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400">
            <Network className="h-3.5 w-3.5" />
            <span>TOPOLOGY & RELATIONSHIPS</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI KNOWLEDGE GRAPH
          </h2>
          <p className="mt-2 text-sm text-slate-400 font-sans">
            Interactive neural map representing Deepak's technical nodes and system relationships
          </p>
        </div>

        {/* Graph Canvas Container */}
        <div
          ref={containerRef}
          className="lab-panel relative mx-auto h-[540px] w-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-navy-950/80 p-6 select-none"
        >
          {/* Background Grid & Coordinates */}
          <div className="tech-grid absolute inset-0 opacity-25" />
          <div className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] text-slate-500">
            NEURAL_TOPOLOGY // V2.0
          </div>
          <div className="pointer-events-none absolute top-4 right-4 font-mono text-[10px] text-cyan-400/80">
            CLICK NODE TO INSPECT
          </div>

          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none">
            {graphEdges.map((edge, idx) => {
              const fromNode = graphNodes.find((n) => n.id === edge.from)
              const toNode = graphNodes.find((n) => n.id === edge.to)
              if (!fromNode || !toNode) return null

              const isHighlighted =
                hoveredNodeId === fromNode.id ||
                hoveredNodeId === toNode.id ||
                selectedNode?.id === fromNode.id ||
                selectedNode?.id === toNode.id

              return (
                <g key={idx}>
                  <line
                    x1={`${fromNode.x}%`}
                    y1={`${fromNode.y}%`}
                    x2={`${toNode.x}%`}
                    y2={`${toNode.y}%`}
                    stroke={isHighlighted ? '#00f0ff' : 'rgba(56, 189, 248, 0.22)'}
                    strokeWidth={isHighlighted ? 2.2 : 1.2}
                    strokeDasharray={isHighlighted ? '4 4' : 'none'}
                    className="transition-all duration-300"
                  />
                  {/* Moving packet pulse along lines */}
                  {isHighlighted && (
                    <circle r="3" fill="#00f0ff">
                      <animateMotion
                        path={`M ${fromNode.x * 5} ${fromNode.y * 5} L ${toNode.x * 5} ${toNode.y * 5}`}
                        dur="1.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Interactive Graph Nodes */}
          {graphNodes.map((node) => {
            const isCenter = node.id === 'deepak'
            const isHovered = hoveredNodeId === node.id
            const isSelected = selectedNode?.id === node.id

            return (
              <div
                key={node.id}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute z-20"
              >
                <button
                  onClick={() => setSelectedNode(node)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  className={`group relative flex flex-col items-center justify-center rounded-xl transition-all duration-300 ${
                    isCenter
                      ? 'h-24 w-28 border-2 border-cyan-400 bg-cyan-950/90 shadow-[0_0_35px_rgba(0,240,255,0.4)]'
                      : 'h-16 w-28 border border-slate-700/80 bg-navy-900/90 shadow-[0_8px_20px_rgba(0,0,0,0.6)] hover:border-cyan-400 hover:scale-105'
                  } ${isSelected ? 'ring-2 ring-cyan-400 scale-105 border-cyan-400' : ''}`}
                >
                  {isCenter && (
                    <span className="absolute -top-2.5 rounded bg-cyan-400 px-2 py-0.2 text-[9px] font-bold text-navy-950 uppercase tracking-widest">
                      NEXUS
                    </span>
                  )}

                  <span
                    className={`font-mono text-xs font-bold tracking-wider ${
                      isCenter ? 'text-white text-sm' : 'text-slate-100 group-hover:text-cyan-300'
                    }`}
                  >
                    {node.label}
                  </span>

                  <span className="font-mono text-[9px] text-cyan-400/80">
                    {node.subtitle}
                  </span>

                  {/* Pulsing indicator dot */}
                  <span
                    className={`absolute bottom-1.5 h-1.5 w-1.5 rounded-full ${
                      isCenter ? 'bg-cyan-400' : 'bg-emerald-400'
                    } ${isHovered ? 'scale-150 animate-ping' : ''}`}
                  />
                </button>
              </div>
            )
          })}

          {/* Node Detail Popup / Inspector Drawer */}
          <AnimatePresence>
            {selectedNode && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="absolute right-4 bottom-4 z-30 w-full max-w-sm rounded-xl border border-cyan-500/40 bg-navy-950/95 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="font-mono text-xs font-bold text-white uppercase">
                      NODE // {selectedNode.label}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="rounded p-1 text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 font-mono text-xs">
                  <p className="text-slate-300 font-sans text-xs leading-relaxed">
                    {selectedNode.description}
                  </p>

                  <div className="pt-2 border-t border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block mb-1">
                      INTEGRATED APPLICATION:
                    </span>
                    <span className="text-cyan-300 text-xs font-bold">
                      {selectedNode.application}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[10px] block mb-1">
                      ASSOCIATED MODULES:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {selectedNode.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-slate-800 bg-navy-900 px-2 py-0.5 text-[10px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
