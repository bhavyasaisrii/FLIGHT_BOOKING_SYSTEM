import React, { useState } from 'react';
import { CreditCard, Smartphone, Building, Wallet, Lock } from 'lucide-react';
import { updateBookingStatus } from '../services/bookingService';

interface PaymentModalProps {
  bookingId: string;
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  bookingId,
  amount,
  onSuccess,
  onCancel,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'wallet'>('card');
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    setTimeout(async () => {
      try {
        const paymentId = `PAY_${Date.now()}`;
        await updateBookingStatus(bookingId, 'confirmed', 'completed', paymentId);
        onSuccess();
      } catch (error) {
        console.error('Payment failed:', error);
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Lock className="w-6 h-6" />
            Secure Payment
          </h2>
          <p className="text-blue-100 mt-1">Your payment is protected with industry-standard encryption</p>
        </div>

        <div className="p-6">
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">Total Amount</span>
              <span className="text-3xl font-bold text-blue-600">
                ₹{amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Select Payment Method</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <CreditCard className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-gray-900">Credit/Debit Card</p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-gray-900">UPI</p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <Building className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-gray-900">Net Banking</p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('wallet')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'wallet'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <Wallet className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-gray-900">Wallets</p>
              </button>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-800">
              <strong>Demo Mode:</strong> This is a demonstration payment interface.
              In production, this would integrate with Stripe for secure payment processing.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePayment}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? 'Processing...' : `Pay ₹${amount.toLocaleString('en-IN')}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
