import { useState } from 'react';
import { Wallet as WalletIcon, Plus, History, ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Wallet = () => {
  const [balance, setBalance] = useState(2450);
  const [showRecharge, setShowRecharge] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const transactions = [
    { id: 1, type: 'credit', amount: 500, description: 'Wallet recharge', date: '2024-03-10' },
    { id: 2, type: 'debit', amount: 3, description: 'Booking #123', date: '2024-03-09' },
    { id: 3, type: 'debit', amount: 3, description: 'Booking #122', date: '2024-03-08' },
    { id: 4, type: 'credit', amount: 1000, description: 'Wallet recharge', date: '2024-03-05' },
  ];

  const handleRecharge = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const amount = parseInt(rechargeAmount);
      setBalance(balance + amount);
      toast.success(`₹${amount} added to wallet!`);
      setShowRecharge(false);
      setRechargeAmount('');
      setLoading(false);
    }, 1000);
  };

  const predefinedAmounts = [500, 1000, 2000, 5000];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Wallet</h1>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 mb-2">Available Balance</p>
            <p className="text-4xl font-bold">₹{balance}</p>
            <p className="text-blue-100 mt-2">{Math.floor(balance / 3)} bookings available</p>
          </div>
          <WalletIcon className="h-16 w-16 text-blue-300" />
        </div>
      </div>

      {/* Actions */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => setShowRecharge(true)}
          className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition flex items-center space-x-3"
        >
          <div className="bg-green-100 p-3 rounded-full">
            <Plus className="h-6 w-6 text-green-600" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold">Recharge Wallet</h3>
            <p className="text-sm text-gray-600">Add credits to your wallet</p>
          </div>
        </button>

        <button className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition flex items-center space-x-3">
          <div className="bg-purple-100 p-3 rounded-full">
            <History className="h-6 w-6 text-purple-600" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold">Transaction History</h3>
            <p className="text-sm text-gray-600">View all transactions</p>
          </div>
        </button>
      </div>

      {/* Recharge Modal */}
      {showRecharge && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Recharge Wallet</h2>
            
            <form onSubmit={handleRecharge} className="space-y-6">
              {/* Predefined Amounts */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Amount
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {predefinedAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setRechargeAmount(amount.toString())}
                      className={`p-3 border rounded-md text-center ${
                        rechargeAmount === amount.toString()
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'hover:border-gray-400'
                      }`}
                    >
                      <span className="font-semibold">₹{amount}</span>
                      <p className="text-xs text-gray-500">+{amount/3} credits</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Or Enter Amount
                </label>
                <input
                  type="number"
                  value={rechargeAmount}
                  onChange={(e) => setRechargeAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="50"
                  step="1"
                />
              </div>

              {rechargeAmount && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    You will get <span className="font-bold">{Math.floor(parseInt(rechargeAmount) / 3)} credits</span>
                  </p>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={!rechargeAmount || loading}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Recharge'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowRecharge(false);
                    setRechargeAmount('');
                  }}
                  className="flex-1 border border-gray-300 py-2 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between py-2 border-b">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <ArrowUpRight className={`h-4 w-4 ${
                    transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                  } ${transaction.type === 'debit' ? 'transform rotate-90' : ''}`} />
                </div>
                <div>
                  <p className="font-medium">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <span className={`font-semibold ${
                transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
              }`}>
                {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;