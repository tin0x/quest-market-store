import useAuth from '@app/providers/auth-provider/useAuth';
import Loader from '@shared/ui/loader/Loader';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedOnlyPublic = () => {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedOnlyPublic;
