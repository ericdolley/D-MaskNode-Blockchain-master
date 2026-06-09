import { useState } from 'react'
import Web3 from 'web3'

function App() {

    const [address, setAddress] = useState('')
    const [balance, setBalance] = useState('')
    const [receiver, setReceiver] = useState('')
    const [amount, setAmount] = useState('')
    const [txHash, setTxHash] = useState('')

    let web3 = null

    const connectWallet = async () => {

        if (!window.ethereum) {
            alert('MetaMask not installed')
            return
        }

        const accounts =
            await window.ethereum.request({
                method: 'eth_requestAccounts'
            })

        web3 = new Web3(window.ethereum)

        setAddress(accounts[0])

        const bal =
            await web3.eth.getBalance(accounts[0])

        setBalance(
            web3.utils.fromWei(bal, 'ether')
        )
    }

    const sendEth = async () => {

        if (!address) {
            alert('Connect wallet first')
            return
        }

        web3 = new Web3(window.ethereum)

        const transaction = {
            from: address,
            to: receiver,
            value: web3.utils.toWei(amount, 'ether')
        }

        const hash =
            await window.ethereum.request({
                method: 'eth_sendTransaction',
                params: [transaction]
            })

        setTxHash(hash)
    }

    return (
        <div className="min-h-screen p-[30px] bg-[linear-gradient(135deg,#0f172a,#1e293b,#312e81)]">

            <div className="max-w-[1200px] mx-auto">

                <div className="text-center mb-10 text-white">

                    <h1 className="text-[32px] md:text-[48px] mb-[10px] font-bold">
                        D-Mask Wallet
                    </h1>

                    <p className="text-[#cbd5e1]">
                        Lets make a new rich world!
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[25px]">

                    <div className="bg-white/[0.08] backdrop-blur-[15px] rounded-[24px] p-[25px] text-white border border-white/10">

                        <h2 className="text-2xl font-bold">👛 Wallet Information</h2>

                        <button
                            onClick={connectWallet}
                            className="w-full p-[15px] mt-[10px] rounded-[12px] bg-[#2563eb] text-white cursor-pointer text-[16px]"
                        >
                            Connect MetaMask
                        </button>

                        <div className="mt-[20px]">
                            <span className="block mb-[8px] text-[#94a3b8]">
                                Wallet Address
                            </span>
                            <div className="bg-[#0f172a] p-[15px] rounded-[12px] break-all">
                                {address || 'Wallet Not Connected'}
                            </div>
                        </div>

                        <div className="mt-[20px]">
                            <span className="block mb-[8px] text-[#94a3b8]">
                                Balance
                            </span>
                            <div className="text-[32px] font-bold text-[#22c55e]">
                                {balance || '0.00'} ETH
                            </div>
                        </div>

                    </div>

                    <div className="bg-white/[0.08] backdrop-blur-[15px] rounded-[24px] p-[25px] text-white border border-white/10">

                        <h2 className="text-2xl font-bold">💸 Send ETH</h2>

                        <input
                            value={receiver}
                            onChange={(e) => setReceiver(e.target.value)}
                            placeholder="Receiver Wallet Address"
                            className="w-full p-[15px] mb-[15px] mt-[20px] rounded-[12px] bg-[#0f172a] text-white focus:outline-none"
                        />

                        <input
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Amount (ETH)"
                            className="w-full p-[15px] mb-[15px] rounded-[12px] bg-[#0f172a] text-white focus:outline-none"
                        />

                        <button
                            onClick={sendEth}
                            className="w-full p-[15px] rounded-[12px] bg-[#16a34a] text-white cursor-pointer text-[16px]"
                        >
                            Send Transaction
                        </button>

                    </div>

                </div>

                {
                    txHash &&
                    <div className="mt-[25px] bg-white/[0.08] rounded-[24px] p-[25px] text-white">
                        <h3 className="text-lg font-bold">
                            ✅ Transaction Submitted
                        </h3>
                        <p className="mt-[10px] text-[#4ade80] break-all">
                            {txHash}
                        </p>
                    </div>
                }

            </div>

        </div>
    )
}

export default App
