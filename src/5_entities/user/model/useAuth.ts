import { AuthContext } from '@entities/user';
import { useContext } from 'react';

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside a AuthProvider');
  }

  return context;
};

export default useAuth;
