import { motion } from 'framer-motion'
import { Palette, Layers, Zap, Layout, Monitor, Smartphone, Globe, Code2, Sparkles, ExternalLink } from 'lucide-react'
import { cn } from './lib/utils'

const components = [
    {
        title: "互動式卡片",
        desc: "具備彈性物理效果的 3D 懸停體驗。",
        icon: <Layers className="w-6 h-6" color="#3b82f6" />,
        color: "from-blue-500/20 to-indigo-500/20"
    },
    {
        title: "動態漸層",
        desc: "為標題設計的動畫網格漸層效果。",
        icon: <Palette className="w-6 h-6" color="#ec4899" />,
        color: "from-pink-500/20 to-rose-500/20"
    },
    {
        title: "微交互動效",
        desc: "流暢的按鈕狀態切換與過渡動畫。",
        icon: <Zap className="w-6 h-6" color="#f59e0b" />,
        color: "from-amber-500/20 to-orange-500/20"
    },
    {
        title: "Bento 佈局",
        desc: "現代化的馬賽克網格排列系統。",
        icon: <Layout className="w-6 h-6" color="#10b981" />,
        color: "from-emerald-500/20 to-teal-500/20"
    }
]

export default function App() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">

            {/* Hero */}
            <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden px-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center"
                >
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 uppercase">
                        前端 <br />
                        <span className="gradient-text">實驗室</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                        精選現代網頁介面、高階實驗性動畫與架構模式的技術展示空間。
                    </p>

                    <div className="mt-8 flex gap-4 justify-center">
                        <button className="h-12 px-8 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all flex items-center gap-2">
                            探索元件 <Sparkles className="w-4 h-4" />
                        </button>
                        <a href="http://localhost:3002" target="_blank" className="h-12 px-8 rounded-full border border-white/10 flex items-center gap-2 hover:bg-white/5 transition-all">
                            主作品集 <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                {/* Floating elements */}
                <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            </section>

            {/* Component Gallery */}
            <section className="max-w-6xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {components.map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className={cn(
                                "p-8 rounded-3xl border border-white/5 bg-gradient-to-br transition-all relative group",
                                item.color
                            )}
                        >
                            <div className="mb-6 p-3 bg-black/40 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Showcase Showcase */}
            <section className="bg-zinc-950/50 border-t border-white/5 py-24">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6 text-left">
                            <h2 className="text-4xl font-bold tracking-tight">響應式 <br /><span className="text-blue-500">極致表現</span></h2>
                            <p className="text-gray-400 leading-relaxed">
                                每個元件都經過多種視窗尺寸的壓力測試，確保從大型 4K 螢幕到微型行動裝置都能獲得無縫的體驗。
                            </p>
                            <ul className="space-y-4">
                                {[
                                    { icon: <Monitor className="w-5 h-5" />, text: "原生桌機質感" },
                                    { icon: <Smartphone className="w-5 h-5" />, text: "觸控操作優化" },
                                    { icon: <Globe className="w-5 h-5" />, text: "無障礙體驗 (a11y) 為主" },
                                    { icon: <Code2 className="w-5 h-5" />, text: "乾淨且模組化的程式碼" },
                                ].map((feature, j) => (
                                    <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                                        <div className="text-blue-500">{feature.icon}</div>
                                        {feature.text}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex-1 relative">
                            <div className="aspect-square rounded-full bg-blue-500/10 blur-[100px] absolute inset-0" />
                            <div className="relative border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000"
                                    alt="程式碼預覽"
                                    className="grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="py-12 border-t border-white/5 text-center text-gray-600 text-sm">
                使用 React, Framer Motion 與 Tailwind CSS 構建。
            </footer>
        </div>
    )
}
