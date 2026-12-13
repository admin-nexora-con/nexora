import React, { useState, useEffect } from 'react';
import { Upload, CheckCircle2, AlertCircle, FileText, Download, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../api/axios';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const CertificatePayment = () => {
  const user = useAuthStore(state => state.user);
  const [paymentStatus, setPaymentStatus] = useState<'PENDING_PAYMENT' | 'PENDING_APPROVAL' | 'APPROVED'>('PENDING_PAYMENT');
  const [transactionId, setTransactionId] = useState('');
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);

  const [offer, setOffer] = useState<any>(null);
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);

  useEffect(() => {
    fetchOffer();
    fetchPaymentStatus();
  }, []);

  const fetchPaymentStatus = async () => {
    try {
      const res = await api.get('/payments/my-payment');
      if (res.data) {
        if (res.data.status === 'PENDING_VERIFICATION') setPaymentStatus('PENDING_APPROVAL');
        else if (res.data.status === 'APPROVED') setPaymentStatus('APPROVED');
        else setPaymentStatus('PENDING_PAYMENT');
      }
    } catch (e) {
      setPaymentStatus('PENDING_PAYMENT');
    }
  };

  const fetchOffer = async () => {
    try {
      const res = await api.get('/users/my-offer');
      setOffer(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (!offer?.issueDate) return;
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const issueDate = new Date(offer.issueDate).getTime();
      const thirtyMins = 30 * 60 * 1000;
      const diff = now - issueDate;
      
      if (diff >= thirtyMins) {
        setTimeRemaining('READY');
        clearInterval(interval);
      } else {
        const remaining = thirtyMins - diff;
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        setTimeRemaining(`${minutes}m ${seconds}s`);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [offer]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post(`/users/submit-payment?transactionId=${transactionId}`);
      if (res.status === 200) {
        setPaymentStatus('PENDING_APPROVAL');
      }
      alert("Payment details submitted successfully! Admins have been notified.");
    } catch (e: any) {
      console.error(e);
      alert("Failed to submit payment details: " + (e.response?.data || e.message));
    }
  };

  const handleRequestOffer = async () => {
    try {
      const res = await api.post('/users/request-offer');
      setOffer(res.data);
      alert("Offer letter requested! It will be available to download in 1 hour.");
    } catch (e) {
      alert("Failed to request offer letter.");
    }
  };

  const handleDownloadCertificate = async () => {
    if (!user || paymentStatus !== 'APPROVED') return;
    setIsGeneratingCert(true);
    try {
      const response = await api.get('/payments/my-certificate', { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'NEXORA_Certificate.pdf';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      alert('Certificate unavailable. Payment must be approved by the admin.');
      await fetchPaymentStatus();
    } finally {
      setIsGeneratingCert(false);
    }
  };

  const handleDownload = async () => {
    if (!user) return;
    
    setIsGeneratingPdf(true);
    try {
      const element = document.getElementById('offer-letter-template-hidden');
      if (!element) return;
      
      // Temporarily show the element off-screen for html2canvas
      element.style.display = 'block';
      
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${user.firstName}_NEXORA_Offer_Letter.pdf`);
    } catch (e) {
      console.error('PDF Generation failed:', e);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      const element = document.getElementById('offer-letter-template-hidden');
      if (element) element.style.display = 'none';
      setIsGeneratingPdf(false);
    }
  };

  if (!user?.domain) {
    return (
       <div className="max-w-4xl mx-auto space-y-6">
         <div className="glass-card p-12 text-center rounded-2xl flex flex-col items-center">
           <AlertCircle className="mb-4 text-orange-500" size={48} />
           <h3 className="text-2xl font-bold mb-2">Select Your Domain First</h3>
           <p className="text-slate-500 mb-6 max-w-md">You must select an internship domain in your profile before your official offer letter and certificates can be generated.</p>
           <Link to="/student/profile" className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-bold shadow-md transition-colors">
             Go to Profile
           </Link>
         </div>
       </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Offer Letter Section */}
      <div className="glass-card p-8 rounded-2xl border-l-4 border-blue-500 bg-gradient-to-r from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              {!offer?.requestedAt ? 'Request Your Offer Letter' : timeRemaining === 'READY' ? 'Your Offer Letter is Ready!' : 'Generating Offer Letter...'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Congratulations, <strong className="text-primary-600 dark:text-primary-400">{user?.firstName} {user?.lastName}</strong>! 
              {!offer?.requestedAt 
                ? ` You can now request your official offer letter for the ${user?.domain} internship.` 
                : timeRemaining === 'READY' 
                  ? ' Your official offer letter is now ready to download.' 
                  : ' Your offer letter is being processed and will be available shortly.'}
            </p>
          </div>
          
          {!offer?.requestedAt ? (
            <button 
              onClick={handleRequestOffer}
              className="flex whitespace-nowrap items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-md font-bold shadow-blue-500/20 hover:shadow-lg"
            >
              <FileText size={20} /> Request Offer Letter
            </button>
          ) : timeRemaining === 'READY' ? (
            <button 
              onClick={handleDownload}
              disabled={isGeneratingPdf}
              className="flex whitespace-nowrap items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-all shadow-md font-bold shadow-green-500/20 hover:shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isGeneratingPdf ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />} 
              {isGeneratingPdf ? 'Generating...' : 'Download Offer'}
            </button>
          ) : (
            <button 
              disabled
              className="flex whitespace-nowrap items-center gap-2 px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-500 rounded-xl font-bold cursor-not-allowed border border-slate-300 dark:border-slate-700"
            >
              <FileText size={20} className="animate-pulse" /> Available in {timeRemaining}
            </button>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Certificate Generation</h2>
        <p className="text-slate-500 text-sm">Pay the processing fee to receive your verified internship certificate.</p>
      </div>

      {paymentStatus === 'PENDING_PAYMENT' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* QR Code Section */}
          <div className="glass-card p-8 rounded-2xl flex flex-col items-center text-center">
            <h3 className="text-xl font-bold mb-2">Scan to Pay</h3>
            <p className="text-slate-500 text-sm mb-6">Processing Fee: <span className="font-bold text-slate-800 dark:text-slate-200">₹100</span></p>
            
            <div className="w-48 h-48 bg-white p-2 rounded-xl mb-6 shadow-md border border-slate-200">
              {/* Placeholder for actual UPI QR image */}
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=thiyagarajankkrishnamoorthy@okicici&pn=Nexora&am=100" alt="UPI QR Code" className="w-full h-full object-contain" />
            </div>
            
            <p className="text-sm text-slate-500">Scan the QR code using your UPI payment app.</p>
          </div>

          {/* Upload Section */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-6">Verify Payment</h3>
            <form onSubmit={handleUpload} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Transaction ID / UTR</label>
                <input 
                  type="text" 
                  required
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  placeholder="e.g., 319283746592" 
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Payment Screenshot</label>
                <div 
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group relative"
                  onClick={() => document.getElementById('screenshot-upload')?.click()}
                >
                  <Upload className="mx-auto mb-3 text-slate-400 group-hover:text-primary-500 transition-colors" size={32} />
                  {screenshotFile ? (
                    <p className="text-sm font-bold text-primary-600 dark:text-primary-400">{screenshotFile.name}</p>
                  ) : (
                    <>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
                    </>
                  )}
                  <input 
                    type="file" 
                    id="screenshot-upload" 
                    className="hidden" 
                    accept="image/png, image/jpeg" 
                    onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                  />
                </div>
              </div>

              <button type="submit" className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20">
                Submit for Verification
              </button>
            </form>
          </div>
        </div>
      )}

      {paymentStatus === 'PENDING_APPROVAL' && (
        <div className="glass-card p-12 rounded-2xl text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6">
            <AlertCircle size={40} />
          </div>
          <h3 className="text-2xl font-bold mb-2">Verification Pending</h3>
          <p className="text-slate-500 max-w-md">
            We have received your payment details. Our admin team will verify the transaction within 24 hours. 
            Your certificate will be generated once approved.
          </p>
        </div>
      )}

      {paymentStatus === 'APPROVED' && (
        <div className="glass-card p-12 rounded-2xl text-center flex flex-col items-center border-2 border-green-500/20">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-2xl font-bold mb-2">Certificate Generated Successfully!</h3>
          <p className="text-slate-500 max-w-md mb-8">
            Congratulations on completing your internship. Your verified digital certificate is now ready to download and share.
          </p>
          
          <div className="flex gap-4">
            <button 
              onClick={handleDownloadCertificate}
              disabled={isGeneratingCert}
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isGeneratingCert ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />} 
              {isGeneratingCert ? 'Generating...' : 'Download PDF'}
            </button>
          </div>
          <p className="mt-6 text-sm text-slate-500">Certificate ID: <span className="font-mono font-bold text-slate-700 dark:text-slate-300">NXR-{new Date().getFullYear()}-{user?.id || '001'}</span></p>
        </div>
      )}

      {/* Removed dev toggle buttons */}

      {/* Hidden Offer Letter Template for PDF Generation */}
      <div 
        id="offer-letter-template-hidden" 
        style={{ 
          display: 'none', 
          position: 'absolute', 
          top: '-9999px', 
          left: '-9999px', 
          width: '794px', // Standard A4 pixel width approx
          height: '1123px', // Standard A4 pixel height approx
          backgroundColor: 'white' 
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Background Template Image */}
          <img 
            src="/offer_letter_template.png" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
            alt="Offer Letter Template Background" 
          />
          
          {/* White Rectangles to obscure the hardcoded template text */}
          <div style={{ position: 'absolute', top: '215px', left: '40px', right: '40px', height: '650px', backgroundColor: 'white' }}></div>
          
          {/* Dynamic Content Overlay */}
          <div style={{ position: 'absolute', top: '245px', left: '75px', right: '75px', fontFamily: '"Arial", sans-serif', fontSize: '18px', color: '#1a1a1a', lineHeight: '1.6' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '35px', color: '#111', fontFamily: 'serif' }}>OFFER LETTER</h2>
            
            <p style={{ marginBottom: '28px' }}>
              We are pleased to offer <strong style={{ color: '#ef4444' }}>{((user?.firstName || '') + ' ' + (user?.lastName || '')).trim().toUpperCase()}</strong> the opportunity to join NEXORA as a <strong style={{ color: '#ef4444' }}>{(user?.domain || 'Intern').toUpperCase()}</strong> Intern.
            </p>
            
            <p style={{ marginBottom: '28px' }}>
              Your internship will commence on <strong style={{ color: '#ef4444' }}>{
                (() => {
                  const d = new Date();
                  return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
                })()
              }</strong> and continue until <strong style={{ color: '#ef4444' }}>{
                (() => {
                  const endDate = new Date();
                  const periodStr = user?.internshipPeriod || '1 Month';
                  const months = parseInt(periodStr.split(' ')[0]) || 1;
                  endDate.setMonth(endDate.getMonth() + months);
                  return `${String(endDate.getDate()).padStart(2, '0')}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${endDate.getFullYear()}`;
                })()
              }</strong>.
            </p>
            
            <p style={{ marginBottom: '28px' }}>
              During this internship, you will have the opportunity to enhance your technical skills, work on practical projects, and gain valuable industry experience under the guidance of our team.
            </p>
            
            <p style={{ marginBottom: '28px' }}>
              We are confident that your dedication and enthusiasm will make a meaningful contribution to NEXORA. We look forward to supporting your professional growth and wish you a rewarding internship experience.
            </p>
            
            <p style={{ marginBottom: '28px' }}>
              Congratulations, and welcome to <strong>NEXORA!</strong>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CertificatePayment;
