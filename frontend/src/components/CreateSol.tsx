import { useState } from 'react';
import { Plus, Copy, Trash2 } from 'lucide-react';
import { mnemonicToSeedSync } from 'bip39';
import { derivePath } from 'ed25519-hd-key';
import { Keypair } from '@solana/web3.js';
import nacl from 'tweetnacl';

interface CreateSolProps {
  mnemonic: string;
}



export const CreateSol: React.FC<CreateSolProps> = ({ mnemonic }) => {
  const [addresses, setAddresses] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState<string>('');

  const generateAddress = () => {
    try {
      // Convert mnemonic to seed
      const seed = mnemonicToSeedSync(mnemonic);

      // Solana derivation path: m/44'/501'/{index}'/0'
      const path = `m/44'/501'/${currentIndex}'/0'`;

      // Derive the key
      const derivedSeed = derivePath(path, seed.toString('hex')).key;

      // Create keypair
      const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
      const keypair = Keypair.fromSecretKey(secret);

      // Add to addresses
      setAddresses([...addresses, keypair.publicKey.toBase58()]);

      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      console.error('Error generating Solana address:', error);
      alert('Error generating address. Please check console.');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  const deleteAddress = (index: number) => {
    setAddresses(addresses.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="text-2xl">◎</span>
          Solana address
        </h3>
        <button
          onClick={generateAddress}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Wallet
        </button>
      </div>

      <div className="space-y-3">
        {addresses.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
            <p className="text-slate-500">No wallets generated yet</p>
            <p className="text-sm text-slate-400 mt-1">Click "Add Wallet" to create one</p>
          </div>
        ) : (
          addresses.map((address, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 border border-slate-200 rounded-lg hover:border-purple-300 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">Wallet #{idx + 1}</span>
                <button
                  onClick={() => deleteAddress(idx)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Delete address"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-slate-600">Public Address</label>
                    <button
                      onClick={() => copyToClipboard(address)}
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-slate-200 rounded hover:bg-slate-100"
                    >
                      <Copy className="w-3 h-3" />
                      {copied === address ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <p className="font-mono text-xs text-slate-800 bg-white p-2 rounded border border-slate-200 break-all">
                    {address}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
