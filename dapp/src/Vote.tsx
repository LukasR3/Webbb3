import { useEffect, useState } from 'react'
import { useAccount, useConfig } from 'wagmi'
import { readContract, writeContract, waitForTransactionReceipt } from '@wagmi/core'
import ABI from './ABI.json'
import Loading from './Loading'

const PARTICIPANTS = [
  { id: 1, name: 'Manoel Gomes', image: 'https://akamai.sscdn.co/uploadfile/letras/fotos/5/0/5/6/50560a82a0d9ddc8a93def52f63a9c8f.jpg' },
  { id: 2, name: 'Toguro', image: 'https://i.metroimg.com/uB8ZuQ-W-BWSXgDdU9rRkLQqA7wpluqekSMvbZvwgpM/w:1200/q:85/f:webp/plain/2024/12/25140709/Toguro-Influencer-Mansao-Maromba.jpg' },
]


type Voting = {
  option1: string;
  option2: string;
  votes1: number;
  votes2: number;
  maxDate: number;
}

export default function Vote() {

const CONTRACT_ADDRESS = '0xAD6AB52E0195FD86A38C8A72a6BACFB14e85976d' as `0x${string}`;

const config = useConfig();
const { address } = useAccount();

const [message, setMessage] = useState<string>('');
const [voting, setVoting] = useState<Voting>({
  option1: '',
  option2: '',
  votes1: 0,
  votes2: 0,
  maxDate: 0,
});
const [showVotes, setShowVotes] = useState<number>(0);
const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const chainId = config.chains[0].id;
    setIsLoading(true);

    // Array de promessas de carregamento inicial
    const promises: Promise<any>[] = [];

    // Busca dados da votação atual
    const votingPromise = readContract(config, {
      address: CONTRACT_ADDRESS,
      abi: ABI,
      chainId,
      functionName: 'getCurrentVoting',
      args: []
    })
    .then((result) => {
      setVoting(result as Voting);
    });
    promises.push(votingPromise);

    // Se tiver endereço, busca se o usuário já votou
    if (address) {
      const voteCheckPromise = readContract(config, {
        address: CONTRACT_ADDRESS,
        abi: ABI,
        chainId,
        functionName: 'currentVoting',
        args: []
      })
      .then((votingIndex) => {
        return readContract(config, {
          address: CONTRACT_ADDRESS,
          abi: ABI,
          chainId,
          functionName: 'votes',
          args: [votingIndex, address]
        });
      })
      .then((result) => {
        const vote = result as [bigint, bigint];
        if (Number(vote[1]) > 0) {
          setShowVotes(Number(vote[0]));
        }
      });
      promises.push(voteCheckPromise);
    }

    // Só encerra o loading quando TODAS as verificações iniciais terminarem
    Promise.all(promises)
      .catch((err) => {
        console.error('Erro no carregamento inicial:', err);
        setMessage(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [address])

function isExpired() {
  return Number(voting.maxDate) < (Date.now() / 1000);
}

function getMaxDate() {
  return new Date(Number(voting.maxDate) * 1000).toLocaleString('pt-BR');
}

function doVote(choice: number) {
  writeContract(config, {
    address: CONTRACT_ADDRESS,
    abi: ABI,
    chainId: config.chains[0].id,
    functionName: 'addVote',
    args: [choice],
  })
  .then((txHash) => {
    setMessage('Transação enviada! Aguardando confirmação na blockchain...');
    return waitForTransactionReceipt(config, { hash: txHash });
  })
  .then((receipt) => {
    if (receipt.status === 'reverted') {
      setMessage('Seu voto já foi registrado! Confira o resultado acima.');
    } else {
      setShowVotes(choice);
      setMessage('Voto registrado com sucesso!');
    }
  })
  .catch((err) => {
    console.error(err);
    if (err.message?.includes('User rejected') || err.message?.includes('denied'))
      setMessage('Transação cancelada pelo usuário.');
    else if (err.message?.includes('revert') || err.message?.includes('already'))
      setMessage('Seu voto já foi registrado! Confira o resultado acima.');
    else
      setMessage(err.message);
  })
}

function btnVote1Click() {
  setMessage('Conectando à blockchain para registrar seu voto...');
  doVote(1);
}

function btnVote2Click() {
  setMessage('Conectando à blockchain para registrar seu voto...');
  doVote(2);
}

function getVotesCount(option: number) {
  if (option === 1)
     return showVotes === option ? Number(voting.votes1) + 1 : Number(voting.votes1);
  else    return showVotes === option ? Number(voting.votes2) + 1 : Number(voting.votes2);
}

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="text-center">
        <span className="inline-block px-4 py-1 rounded-full bg-bbb-yellow text-black font-black italic text-xs uppercase tracking-widest mb-4">
          Gshow • Web3
        </span>
        <div className="h-1 w-24 bg-linear-to-r from-bbb-blue to-bbb-pink rounded-full mx-auto mb-4" />
        {showVotes > 0 ? (
          <div className="text-bbb-blue font-bold text-sm mb-2">✓ Seu voto foi registrado</div>
        ) : isExpired() ? (
          <div className="text-red-500 font-bold text-sm mb-2">Votação Encerrada</div>
        ) : (
          <div className="text-green-500 font-bold text-sm mb-2">
            Votação Aberta - Encerramento: {getMaxDate()}
          </div>
        )}
        
        <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
          Quem deve ser <span className="text-bbb-pink underline decoration-bbb-blue decoration-4">eliminado</span>?
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {PARTICIPANTS.map((p) => (
          <div 
            key={p.id} 
            className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col items-center transition-all hover:border-bbb-blue/50 hover:bg-white/10"
          >
            <div className="relative mb-6">
              <div className="absolute -inset-2 rounded-full bg-linear-to-tr from-bbb-blue to-bbb-pink opacity-50 blur-lg group-hover:opacity-100 transition-opacity" />
              <img 
                src={p.image} 
                alt={p.name} 
                className="relative h-32 w-32 rounded-full border-4 border-white object-cover"
              />
            </div>
            
            <h3 className="text-2xl font-black italic uppercase text-white mb-6">
              {p.name}
            </h3>

            <button 
              onClick={p.id === 1 ? btnVote1Click : btnVote2Click}
              disabled={isExpired() || showVotes > 0}
              className="w-full rounded-2xl bg-white py-4 font-black italic uppercase text-black transition-all hover:enabled:bg-bbb-yellow hover:enabled:scale-[1.05] active:enabled:scale-95 shadow-[0_4px_20px_rgba(255,255,255,0.1)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {showVotes > 0 ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="text-bbb-blue">{getVotesCount(p.id).toString()}</span> Votos
                </span>
              ) : (
                <>Vot<span className="text-bbb-blue">ar</span></>
              )}
            </button>
          </div>
        ))}
      </div>

      {message && (
        <div className={`rounded-3xl border p-6 text-center animate-in slide-in-from-bottom duration-500 ${
          message.includes('sucesso') || message.includes('Conectando')
            ? 'bg-bbb-blue/10 border-bbb-blue/30 text-bbb-blue' 
            : 'bg-red-500/10 border-red-500/30 text-red-400'
        }`}>
          <p className="text-sm font-medium">
            {message}
          </p>
        </div>
      )}

      <div className="rounded-3xl bg-bbb-pink/5 border border-bbb-pink/20 p-6 text-center">
        <p className="text-sm font-medium text-gray-400">
          Votação aberta até o final do programa. Sua participação é via <span className="text-bbb-yellow font-bold uppercase underline">Smart Contract</span>.
        </p>
      </div>
    </div>
  )
}