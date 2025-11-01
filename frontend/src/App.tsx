import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import {CreateEther} from './components/CreateEther';
import {CreateSol} from './components/CreateSol';

const WORD_LIST = [
  'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract', 'absurd', 'abuse',
  'access', 'accident', 'account', 'accuse', 'achieve', 'acid', 'acoustic', 'acquire', 'across', 'act',
  'action', 'actor', 'actress', 'actual', 'adapt', 'add', 'addict', 'address', 'adjust', 'admit',
  'adult', 'advance', 'advice', 'aerobic', 'afford', 'afraid', 'again', 'age', 'agent', 'agree',
  'ahead', 'aim', 'air', 'airport', 'aisle', 'alarm', 'album', 'alcohol', 'alert', 'alien'
];


function App() {
  const [phrase, setPhrase] = useState<string>("");

  const generatePhrase = () => {
    const newPhrase: string[] = [];

    for (let i = 0; i < 12; i++) {
      const randomIndex = Math.floor(Math.random() * WORD_LIST.length);
      newPhrase.push(WORD_LIST[randomIndex]);
    }
    setPhrase(newPhrase.join(" "));
  };



  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <KeyRound className="w-10 h-10 text-slate-700" />
            <h1 className="text-4xl font-bold text-slate-800">Crypto Wallet Generator</h1>
          </div>
          <p className="text-slate-600">Generate secure seed phrases and wallet addresses</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
          <div className="flex justify-center">
            <button
              onClick={generatePhrase}
              className="px-8 py-3 bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Generate Phrase
            </button>
          </div>

          {phrase.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-800 text-center">Your 12-Word Recovery Phrase</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 bg-slate-50 p-6 rounded-lg border-2 border-slate-200">
                {phrase.split(" ").map((word, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white p-3 rounded-md shadow-sm border border-slate-200"
                  >
                    <span className="text-xs font-medium text-slate-500 w-6">{index + 1}.</span>
                    <span className="font-mono text-slate-800">{word}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-amber-700 bg-amber-50 p-4 rounded-lg border border-amber-200">
                ⚠️ Store this phrase securely. Never share it with anyone.
              </p>
            </div>
          )}
        </div>

        {phrase.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">Wallet Addresses</h2>

            <CreateEther mnemonic={phrase} />
            <CreateSol mnemonic={phrase} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
