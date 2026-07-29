'use client'
import { useRef, useState } from 'react'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { TreeNode } from '@/types'

const NODE_W = 170
const NODE_H = 90
const H_GAP  = 24
const V_GAP  = 70

function subtreeWidth(node: TreeNode): number {
  const children = node.children ?? []
  if (children.length === 0) return NODE_W
  const childrenTotalW = children.reduce((acc, c) => acc + subtreeWidth(c), 0) + H_GAP * (children.length - 1)
  return Math.max(NODE_W, childrenTotalW)
}

interface PositionedNode {
  node: TreeNode
  x: number
  y: number
  children: PositionedNode[]
}

function layoutNode(node: TreeNode, x: number, y: number): PositionedNode {
  const children = node.children ?? []
  if (children.length === 0) return { node, x, y, children: [] }

  let curX = x - subtreeWidth(node) / 2 + NODE_W / 2
  const laid: PositionedNode[] = children.map(child => {
    const sw = subtreeWidth(child)
    const childX = curX + sw / 2 - NODE_W / 2
    curX += sw + H_GAP
    return layoutNode(child, childX, y + NODE_H + V_GAP)
  })

  return { node, x, y, children: laid }
}

function flattenLayout(root: PositionedNode): PositionedNode[] {
  const result: PositionedNode[] = [root]
  for (const child of root.children) result.push(...flattenLayout(child))
  return result
}

function Edge({ parent, child }: { parent: PositionedNode; child: PositionedNode }) {
  const x1 = parent.x + NODE_W / 2
  const y1 = parent.y + NODE_H
  const x2 = child.x + NODE_W / 2
  const y2 = child.y
  const midY = y1 + (y2 - y1) / 2

  return (
    <path
      d={`M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`}
      fill="none"
      stroke="#B8855E"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.45"
    />
  )
}

function NodeBox({ pn, onClick }: { pn: PositionedNode; onClick: (n: TreeNode) => void }) {
  const { node, x, y } = pn
  const isMale = node.gender === 'L'
  const accentColor = isMale ? '#3B82F6' : '#EC4899'
  const bgLight = isMale ? '#EFF6FF' : '#FFF1F2'
  const borderColor = isMale ? '#BFDBFE' : '#FBCFE8'
  const initialsColor = isMale ? '#1D4ED8' : '#BE183D'
  const initialsBg = isMale ? '#DBEAFE' : '#FFE4E6'

  return (
    <g transform={`translate(${x},${y})`} onClick={() => onClick(node)} className="cursor-pointer">
      <rect x="2" y="2" width={NODE_W} height={NODE_H} rx="10"
        fill="rgba(26,18,8,0.06)" />

      <rect width={NODE_W} height={NODE_H} rx="10"
        fill="#FFFCF5" stroke={borderColor} strokeWidth="1.5" />

      <rect x="0" y="8" width="4" height={NODE_H - 16} rx="2"
        fill={accentColor} opacity="0.8" />

      <circle cx="28" cy={NODE_H / 2} r="18" fill={initialsBg} stroke={accentColor} strokeWidth="1.2" />
      <text x="28" y={NODE_H / 2 + 1} textAnchor="middle" dominantBaseline="middle"
        fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" fill={initialsColor}>
        {node.full_name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()}
      </text>

      <text x="54" y="34" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700"
        fill="#1A1208">
        {node.full_name.length > 14 ? node.full_name.slice(0, 13) + '…' : node.full_name}
      </text>

      <rect x="54" y="40" width={isMale ? 52 : 64} height="15" rx="7"
        fill={bgLight} stroke={accentColor} strokeWidth="0.8" />
      <text x={isMale ? 80 : 86} y="50.5" textAnchor="middle" fontSize="8"
        fontFamily="Inter, sans-serif" fontWeight="600" fill={accentColor}>
        {isMale ? '♂ Laki-laki' : '♀ Perempuan'}
      </text>

      {node.birth_date && (
        <text x="54" y="68" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="500"
          fill="#1A120890">
          Lahir: {new Date(node.birth_date).toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' })}
        </text>
      )}

      {node.death_date && (
        <text x="54" y="80" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="500"
          fill="#1A120850">
          Wafat: {new Date(node.death_date).toLocaleDateString('id-ID', { year:'numeric' })}
        </text>
      )}

      {(node.spouses?.length ?? 0) > 0 && (
        <g>
          <circle cx={NODE_W - 14} cy="14" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.8" />
          <text x={NODE_W - 14} y="14.5" textAnchor="middle" dominantBaseline="middle"
            fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" fill="#92400E">
            ♥{node.spouses!.length}
          </text>
        </g>
      )}

      {(node.children?.length ?? 0) > 0 && (
        <g>
          <circle cx={NODE_W - 14} cy={NODE_H - 14} r="10" fill="#ECFDF5" stroke="#059669" strokeWidth="0.8" />
          <text x={NODE_W - 14} y={NODE_H - 13.5} textAnchor="middle" dominantBaseline="middle"
            fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" fill="#065F46">
            {node.children!.length}
          </text>
        </g>
      )}
    </g>
  )
}

function DetailPanel({ node, onClose }: { node: TreeNode; onClose: () => void }) {
  const isMale = node.gender === 'L'
  const accentColor = isMale ? '#3B82F6' : '#EC4899'

  return (
    <div className="absolute top-4 right-4 w-72 bg-[#FFFCF5] border border-wood/20 rounded-xl shadow-lg p-5 animate-slide-up z-10">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: isMale ? '#DBEAFE' : '#FFE4E6', color: isMale ? '#1D4ED8' : '#BE183D' }}>
            {node.full_name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-ink text-sm leading-tight">{node.full_name}</h3>
            <span className="text-xs" style={{ color: accentColor }}>{isMale ? 'Laki-laki' : 'Perempuan'}</span>
          </div>
        </div>
        <button onClick={onClose} className="text-ink/30 hover:text-ink text-lg leading-none transition-colors">&times;</button>
      </div>

      <div className="space-y-3 text-sm border-t border-wood/10 pt-3">
        {node.birth_date && (
          <div className="flex items-center gap-2">
            <span className="text-ink/40 text-xs w-12">Lahir</span>
            <span className="text-ink/80">{formatDate(node.birth_date)}</span>
          </div>
        )}
        {node.death_date && (
          <div className="flex items-center gap-2">
            <span className="text-ink/40 text-xs w-12">Wafat</span>
            <span className="text-ink/80">{formatDate(node.death_date)}</span>
          </div>
        )}
        {(node.spouses?.length ?? 0) > 0 && (
          <div>
            <span className="text-ink/40 text-xs block mb-1">Pasangan</span>
            {node.spouses!.map(s => (
              <p key={s.id} className="text-ink/70 text-sm">{s.full_name}</p>
            ))}
          </div>
        )}
        {(node.children?.length ?? 0) > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-ink/40 text-xs w-12">Anak</span>
            <span className="text-ink/80">{node.children!.length} orang</span>
          </div>
        )}
      </div>
    </div>
  )
}

interface FamilyTreeViewProps {
  roots: TreeNode[]
}

export default function FamilyTreeView({ roots }: FamilyTreeViewProps) {
  const [zoom, setZoom] = useState(1)
  const [selected, setSelected] = useState<TreeNode | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  if (!roots || roots.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-ink/40 text-sm">
        Belum ada anggota keluarga untuk ditampilkan.
      </div>
    )
  }

  const TREE_GAP = 100
  let cursorX = 60
  const laid: PositionedNode[] = []
  for (const root of roots) {
    const sw = subtreeWidth(root)
    laid.push(layoutNode(root, cursorX, 40))
    cursorX += sw + TREE_GAP
  }

  const allNodes = laid.flatMap(flattenLayout)
  const maxX = Math.max(...allNodes.map(n => n.x + NODE_W)) + 60
  const maxY = Math.max(...allNodes.map(n => n.y + NODE_H)) + 60

  const edges: { parent: PositionedNode; child: PositionedNode }[] = []
  function collectEdges(pn: PositionedNode) {
    for (const child of pn.children) {
      edges.push({ parent: pn, child })
      collectEdges(child)
    }
  }
  laid.forEach(collectEdges)

  return (
    <div className="relative overflow-hidden rounded-xl border border-wood/15 bg-[#FAF5E8]" style={{ minHeight: 400 }}>
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#8B5E3C 1px, transparent 1px), linear-gradient(90deg, #8B5E3C 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        <button onClick={() => setZoom(z => Math.min(z + 0.15, 2))}
          className="w-8 h-8 bg-[#FFFCF5] border border-wood/20 flex items-center justify-center text-ink/60 hover:text-ink hover:border-gold/50 transition-all rounded-lg shadow-sm">
          <ZoomIn size={15} />
        </button>
        <button onClick={() => setZoom(z => Math.max(z - 0.15, 0.3))}
          className="w-8 h-8 bg-[#FFFCF5] border border-wood/20 flex items-center justify-center text-ink/60 hover:text-ink hover:border-gold/50 transition-all rounded-lg shadow-sm">
          <ZoomOut size={15} />
        </button>
        <button onClick={() => setZoom(1)}
          className="w-8 h-8 bg-[#FFFCF5] border border-wood/20 flex items-center justify-center text-ink/60 hover:text-ink hover:border-gold/50 transition-all rounded-lg shadow-sm">
          <Maximize2 size={13} />
        </button>
      </div>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-4 bg-[#FFFCF5]/90 backdrop-blur border border-wood/15 rounded-lg px-3 py-2 text-[10px] text-ink/50 font-body">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-blue-400" />
          Laki-laki
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-pink-400" />
          Perempuan
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-0.5 bg-wood/50 rounded" />
          Keturunan
        </div>
      </div>

      <div ref={containerRef} className="overflow-auto" style={{ maxHeight: 600 }}>
        <div style={{ transformOrigin: 'top left', transform: `scale(${zoom})`, width: maxX * zoom, height: maxY * zoom }}>
          <svg width={maxX} height={maxY} xmlns="http://www.w3.org/2000/svg">
            {edges.map((e, i) => <Edge key={i} parent={e.parent} child={e.child} />)}
            {allNodes.map(pn => (
              <NodeBox key={pn.node.id} pn={pn} onClick={setSelected} />
            ))}
          </svg>
        </div>
      </div>

      {selected && <DetailPanel node={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
