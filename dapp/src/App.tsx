import { useConnection } from 'wagmi'
import Login from './Login'
import Vote from './Vote'

export default function App() {
  const connection = useConnection()
  
  return (
    <main className="min-h-screen relative overflow-hidden bg-[#0a0a0a] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-size-[20px_20px]">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/80 to-black z-0 pointer-events-none" />

      {/* Background Decorativo - Bonecos BBB - 6 para cada lado, ultra-espalhados */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* LADO ESQUERDO (6 Bonecos) */}
        <img src="/bbb-boneco-1.png" alt="" className="absolute top-[5%] left-[2%] w-60 opacity-10 rotate-12" />
        <img src="/bbb-boneco-2.png" alt="" className="absolute top-[5%] left-[12%] w-80 opacity-7 -rotate-12" />
        <img src="/bbb-boneco-3.png" alt="" className="absolute top-[38%] left-[2%] w-85 opacity-6 rotate-330" />
        <img src="/bbb-boneco-4.png" alt="" className="absolute top-[32%] left-[15%] w-77.5 opacity-8 rotate-10" />
        <img src="/bbb-boneco-1.png" alt="" className="absolute bottom-[5%] left-[15%] w-67.5 opacity-10 -rotate-300" />
        <img src="/bbb-boneco-2.png" alt="" className="absolute bottom-[5%] left-[1%] w-75 opacity-5 rotate-200" />
        
        {/* LADO DIREITO (6 Bonecos) */}
        <img src="/bbb-boneco-3.png" alt="" className="absolute top-[8%] right-[2%] w-77.5 opacity-9 -rotate-12" />
        <img src="/bbb-boneco-4.png" alt="" className="absolute top-[10%] right-[15%] w-67.5 opacity-5 rotate-45" />
        <img src="/bbb-boneco-1.png" alt="" className="absolute top-[30%] right-[3%] w-52.5 opacity-12 -rotate-340" />
        <img src="/bbb-boneco-2.png" alt="" className="absolute top-[45%] right-[13%] w-92.5 opacity-6 rotate-120" />
        <img src="/bbb-boneco-3.png" alt="" className="absolute bottom-[7%] right-[15%] w-80 opacity-11 rotate-330" />
        <img src="/bbb-boneco-4.png" alt="" className="absolute bottom-[5%] right-[1%] w-75 opacity-7 -rotate-30" />
      </div>

      <div className="relative z-10">
        {connection.status === 'connected' ? (
        <div className="mx-auto max-w-4xl p-4 sm:p-8">
          <header className="mb-12 flex flex-col items-center justify-center space-y-4">
            <h1 className="text-7xl font-black italic tracking-tighter text-white uppercase drop-shadow-[0_0_25px_rgba(0,163,255,0.8)]">
              WE<span className="text-bbb-blue text-8xl">BBB</span><span className="text-bbb-yellow">3</span>
            </h1>
            <div className="h-1 w-32 bg-linear-to-r from-bbb-blue via-bbb-pink to-bbb-yellow rounded-full" />
            <div className="flex items-center space-x-2 bg-white/5 px-3 py-2 rounded-full border border-white/10">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-gray-300">Ao Vivo • Blockchain</span>
            </div>
          </header>
          
          <Vote />
        </div>
      ) : (
        <Login />
      )}
      </div>
    </main>
  )
}
