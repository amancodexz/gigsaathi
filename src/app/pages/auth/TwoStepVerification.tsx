import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, ArrowRight } from 'lucide-react';

export default function TwoStepVerification() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  // Protect this route if not authenticated
  useEffect(() => {
    if (!localStorage.getItem('isAuthenticated')) {
      navigate('/login');
    }
    if (localStorage.getItem('isVerified') === 'true') {
      navigate('/');
    }
  }, [navigate]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-advance
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && index > 0 && code[index] === '') {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) return alert('Please enter all 6 digits.');
    
    setIsLoading(true);
    
    // Simulate verification
    setTimeout(() => {
      localStorage.setItem('isVerified', 'true');
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#13131A] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1C1C24] rounded-2xl shadow-2xl border border-white/5 p-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-[#13131A] rounded-full flex items-center justify-center border border-[#FF9F43]/30 mb-4 animate-pulse">
            <Smartphone size={28} className="text-[#FF9F43]" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">2-Step Verification</h1>
          <p className="text-[#A0A0B2] text-sm mt-3 leading-relaxed">
            For your security, we've sent a 6-digit verification code to your registered device. Please enter it below.
          </p>
        </div>

        <form onSubmit={handleVerify} className="flex flex-col items-center">
          <div className="flex gap-2 sm:gap-3 mb-8 w-full justify-center">
            {code.map((digit, idx) => (
              <input 
                key={idx}
                ref={(el) => { inputRefs.current[idx] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(idx, e.target.value)}
                onKeyDown={e => handleKeyDown(idx, e)}
                className="w-10 h-14 sm:w-12 sm:h-16 bg-[#13131A] border-2 border-white/10 rounded-xl text-center text-xl sm:text-2xl font-bold text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all"
              />
            ))}
          </div>

          <button 
            type="submit"
            disabled={isLoading || code.join('').length !== 6}
            className="w-full py-3 px-4 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-xl font-bold transition-all shadow-[0_4px_15px_rgba(201,106,43,0.3)] hover:shadow-[0_6px_25px_rgba(201,106,43,0.5)] hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? 'Verifying...' : 'Verify & Continue'}
            {!isLoading && <ArrowRight size={18} />}
          </button>
          
          <p className="text-[#A0A0B2] text-xs mt-6 text-center">
            Didn't receive the code? <button type="button" className="text-[#FF9F43] hover:underline font-medium ml-1">Resend Code</button>
          </p>
        </form>
      </div>
    </div>
  );
}
