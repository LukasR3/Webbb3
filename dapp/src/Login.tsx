import { useConnect, useConnectors } from 'wagmi'

function Login() {
  const { connect, error } = useConnect()
  const connectors = useConnectors()

  const metamaskConnector = connectors.find(c => c.name.toLowerCase().includes('metamask')) || connectors[0]

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden bg-[#0a0a0a] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-size-[20px_20px]">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/80 to-black z-0 pointer-events-none" />
      
      {/* Bonecos BBB Espalhados pelo Fundo */}
      <img src="/bbb-boneco-1.png" alt="" className="absolute top-[6%] left-[15%] w-58 pointer-events-none rotate-340 z-0" />
      <img src="/bbb-boneco-2.png" alt="" className="absolute bottom-[5%] right-[8%] w-92  pointer-events-none -rotate-10 z-0" />
      <img src="/bbb-boneco-3.png" alt="" className="absolute top-[20%] right-[12%] w-74  pointer-events-none rotate-20 z-0" />
      <img src="/bbb-boneco-4.png" alt="" className="absolute bottom-[10%] left-[15%] w-62 pointer-events-none -rotate-340 z-0" />
      <div className="relative z-10 mb-8 text-center text-white">
        <h1 className="text-7xl font-black italic tracking-tighter uppercase drop-shadow-[0_0_25px_rgba(0,163,255,0.8)]">
          WE<span className="text-bbb-blue text-8xl">BBB</span><span className="text-bbb-yellow">3</span>
        </h1>
        <p className="mt-2 text-sm font-bold uppercase tracking-[0.3em] text-bbb-pink">
          O Reality da Blockchain
        </p>
      </div>

      <div className="relative z-10 w-full max-w-sm space-y-6 rounded-3xl bg-white/5 p-8 backdrop-blur-xl border border-white/10 shadow-2xl">
        <div className="text-center">
          <h2 className="text-2xl text-white uppercase italic tracking-tighter font-black">Entrar na Casa</h2>
          <p className="mt-2 text-[10px] text-gray-400 uppercase tracking-widest font-bold">Aperte o botão para se conectar</p>
        </div>

        <div className="space-y-3">
          {metamaskConnector && (
            <button
              onClick={() => connect({ connector: metamaskConnector })}
              type="button"
              className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-orange-500 px-6 py-5 text-black transition-all hover:scale-[1.05] active:scale-95 shadow-[0_10px_30px_rgba(0,163,255,0.3)]"
            >
              <div className="flex items-center space-x-4 relative z-10">
                <img 
                  src="/MetaMask_Fox.png" 
                  alt="MetaMask" 
                  className="h-16 w-16 object-contain"
                />
                <span className="font-black uppercase italic tracking-tight text-lg">Entrar com MetaMask</span>
              </div>
              <div className="absolute inset-0 z-0 bg-linear-to-r from-bbb-blue to-bbb-pink opacity-0 group-hover:opacity-10 transition-opacity" />
              <svg className="relative z-10 h-6 w-6 text-black group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          )}

          {error && (
            <div className="rounded-xl bg-red-500/10 p-4 text-[10px] font-bold text-red-400 border border-red-500/30 uppercase tracking-tighter text-center">
              Acesso negado: {error.message}
            </div>
          )}
        </div>
        
        <div className="text-center pt-2">
          <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest leading-tight">
            Votação 100% segura <br/> Gerenciada por Smart Contracts
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
