import routes from '@app/router/routes';
import { ToastWidget } from '@widgets/toast-widget';
import { RouterProvider } from 'react-router-dom';

const App = () => {
  return (
    <>
      <RouterProvider router={routes} />
      <ToastWidget />
    </>
  );
};

export default App;
