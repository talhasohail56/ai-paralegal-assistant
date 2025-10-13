'use client';

import { useState, useEffect } from 'react'; 

import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle,
  Loader2,
  Sparkles,
  Brain
} from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'login' | 'verify'>('login');
  const [otp, setOtp] = useState('');
  const [verificationEmail, setVerificationEmail] = useState('');
  
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const verify = searchParams.get('verify');
    const email = searchParams.get('email');
    
    if (verify === 'true' && email) {
      setStep('verify');
      setVerificationEmail(email);
    }
  }, [searchParams]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'initiate' }),
      });

      const data = await response.json();

      if (data.authUrl) {
        window.location.href = data.authUrl;
      } else {
        setError(data.error || 'Failed to initiate Google login.');
      }
    } catch (err) {
      console.error('Google login initiation error:', err);
      setError('Failed to connect to Google. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!otp || otp.length !== 6) {
        setError('Please enter a valid 6-digit code');
        return;
      }

      // Verify OTP
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: verificationEmail, otp }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Verification successful, redirecting to dashboard');
        router.push('/dashboard');
      } else {
        setError(data.error || 'Verification failed');
      }
    } catch (err) {
      console.error('Verify OTP error:', err);
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Basic validation
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }

      if (!email.includes('@')) {
        setError('Please enter a valid email address');
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }

      // Authenticate with database
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Login successful, redirecting to dashboard');
        router.push('/dashboard');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      console.error('Manual login error:', err);
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative flex items-center justify-center p-3 sm:p-4 min-h-screen">
        <div className="w-full max-w-sm sm:max-w-md">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center mb-3 sm:mb-4">
              <div className="relative">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              AI Paralegal Assistant
            </h1>
            <p className="text-sm sm:text-base text-gray-400">
              Sign in to access your intelligent legal analysis platform
            </p>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-2xl border-gray-700/50 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-xl sm:text-2xl">
                  {step === 'login' ? 'Welcome Back' : 'Verify Email'}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {step === 'login' 
                    ? 'Enter your credentials or use Google to access the AI-powered legal platform'
                    : 'Enter the verification code sent to your email'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {step === 'login' ? (
                  <form onSubmit={handleManualLogin} className="space-y-4 sm:space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <label htmlFor="password" className="text-sm font-medium">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7 text-muted-foreground hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm flex items-center space-x-2"
                      >
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span>{error}</span>
                      </motion.div>
                    )}

                    {/* Login Button */}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Signing in...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span>Sign In</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOTP} className="space-y-4 sm:space-y-6">
                    {/* OTP Field */}
                    <div className="space-y-2">
                      <label htmlFor="otp" className="text-sm font-medium">
                        Verification Code
                      </label>
                      <div className="relative">
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit code"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className="text-center text-xl sm:text-2xl tracking-widest"
                          maxLength={6}
                          required
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        We sent a 6-digit code to <strong>{verificationEmail}</strong>
                      </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm flex items-center space-x-2"
                      >
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span>{error}</span>
                      </motion.div>
                    )}

                    {/* Verify Button */}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isLoading || otp.length !== 6}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Verifying...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span>Verify & Sign In</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      )}
                    </Button>

                    {/* Back to Login */}
                    <div className="text-center">
                      <Button
                        type="button"
                        variant="link"
                        className="text-sm"
                        onClick={() => {
                          setStep('login');
                          setOtp('');
                          setError('');
                        }}
                      >
                        ← Back to login
                      </Button>
                    </div>
                  </form>
                )}

                {step === 'login' && (
                  <>
                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                          Or continue with
                        </span>
                      </div>
                    </div>

                    {/* Google Login Button */}
                    <Button
                      variant="outline"
                      className="w-full flex items-center space-x-2"
                      onClick={handleGoogleLogin}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M44.5 20H24V28.5H35.5C34.7 32.5 32.1 35.1 28.5 37.1V42.5H44.5C44.5 42.5 48 38.5 48 28.5C48 18.5 44.5 14.5 44.5 14.5V20Z" fill="#4285F4"/>
                          <path d="M24 44.5C30.5 44.5 36.1 42.3 40.5 38.5L28.5 37.1C26.1 38.5 23.1 39.5 20 39.5C14.5 39.5 9.8 35.8 8.1 30.5L2.5 34.5C4.5 39.5 9.5 44.5 24 44.5Z" fill="#34A853"/>
                          <path d="M8.1 30.5C7.5 28.5 7.5 26.5 7.5 24.5C7.5 22.5 7.5 20.5 8.1 18.5L2.5 14.5C1.5 16.5 1 20.5 1 24.5C1 28.5 1.5 32.5 2.5 34.5L8.1 30.5Z" fill="#FBBC05"/>
                          <path d="M24 7.5C27.1 7.5 30.1 8.5 32.5 9.9L40.5 2.5C36.1 0.5 30.5 -1.5 24 -1.5C9.5 -1.5 4.5 3.5 2.5 8.5L8.1 12.5C9.8 7.2 14.5 3.5 20 3.5C23.1 3.5 26.1 4.5 28.5 5.9L24 7.5Z" fill="#EA4335"/>
                        </svg>
                      )}
                      <span>Continue with Google</span>
                    </Button>

                    {/* Registration Link */}
                    <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium">New to AI Paralegal?</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>Create your account to get started with AI-powered legal analysis.</p>
                        <Button
                          variant="link"
                          className="p-0 h-auto text-blue-500 hover:text-blue-600"
                          onClick={() => router.push('/register')}
                        >
                          Sign up here
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 text-center text-muted-foreground text-xs"
          >
            &copy; {new Date().getFullYear()} AI Paralegal Assistant. All rights reserved.
          </motion.div>
        </div>
      </div>
    </div>
  );
}