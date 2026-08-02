import React, { useEffect, useState } from 'react';
import { Bell, FileText, CheckCircle2 } from 'lucide-react';
import { api } from '../../api/axios';

interface Payment {
  id: number;
  student: { firstName: string; lastName: string };
  studentDomain: string;
  transactionId: string;
  amount: number;
  status: string;
  createdAt: string;
}

const AdminAlerts = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/admin/payments/pending');
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await api.post(`/admin/payments/${id}/approve`);
      setPayments(payments.filter(p => p.id !== id));
      alert("Payment Approved!");
    } catch (err) {
      alert("Failed to approve");
    }
  };

  const handleDecline = async (id: number) => {
    try {
      await api.post(`/admin/payments/${id}/decline`);
      setPayments(payments.filter(p => p.id !== id));
      alert("Payment Declined!");
    } catch (err) {
      alert("Failed to decline");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Bell className="text-primary-600" /> Alerts & Notifications
        </h2>
        <p className="text-slate-500 text-sm">Monitor student requests for offer letters and certificates.</p>
      </div>

      <div className="glass-card rounded-2xl p-6">
        {loading ? (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-slate-100 dark:bg-slate-800 rounded-xl" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Bell size={48} className="mx-auto mb-4 opacity-20" />
            <p className="font-medium">No pending payments right now</p>
            <p className="text-sm">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="p-4 rounded-xl border flex items-start gap-4 transition-colors bg-white dark:bg-slate-900 border-border">
                <div className="p-2 rounded-full mt-1 bg-blue-100 text-blue-600">
                  <FileText size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100">
                    Payment from {payment.student?.firstName} {payment.student?.lastName}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Domain: <strong>{payment.studentDomain}</strong> | Transaction ID: <strong>{payment.transactionId}</strong>
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(payment.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <button onClick={() => handleApprove(payment.id)} className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Approve
                  </button>
                  <button onClick={() => handleDecline(payment.id)} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAlerts;
