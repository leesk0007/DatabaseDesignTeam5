import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('아이디와 비밀번호를 입력해주세요');
      return;
    }

    // 로딩 시작
    setIsLoading(true);
    setError('');

    // 2초 후 로그인 (연결 애니메이션 효과)
    setTimeout(() => {
      onLogin();
    }, 2000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--blue-lightest)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl shadow-xl p-8"
        style={{ backgroundColor: 'white' }}
      >
        {/* 로고 및 제목 */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: 'var(--blue-light)' }}
          >
            <Calendar className="w-8 h-8" style={{ color: 'var(--navy-primary)' }} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl mb-2"
            style={{ color: 'var(--navy-primary)' }}
          >
            한성대학교 학습 관리 시스템
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm"
            style={{ color: 'rgba(26, 77, 143, 0.6)' }}
          >
            로그인하여 일정을 관리하세요
          </motion.p>
        </div>

        {/* 로그인 폼 */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username" style={{ color: 'var(--navy-primary)' }}>
              아이디
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="아이디를 입력하세요"
              className="h-12"
              style={{
                borderColor: 'rgba(26, 77, 143, 0.2)',
                color: 'var(--navy-primary)'
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" style={{ color: 'var(--navy-primary)' }}>
              비밀번호
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              className="h-12"
              style={{
                borderColor: 'rgba(26, 77, 143, 0.2)',
                color: 'var(--navy-primary)'
              }}
            />
          </div>

          {error && (
            <div
              className="text-sm p-3 rounded-lg"
              style={{
                backgroundColor: 'rgba(255, 77, 77, 0.1)',
                color: '#d32f2f'
              }}
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-12 text-white transition-all"
            style={{ backgroundColor: 'var(--navy-primary)' }}
            disabled={isLoading}
          >
            로그인
          </Button>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-2 text-sm"
              style={{ color: 'var(--navy-primary)' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 className="w-4 h-4" />
              </motion.div>
              <span>연결 중...</span>
            </motion.div>
          )}
        </form>

        {/* 추가 정보 */}

      </motion.div>
    </div>
  );
}