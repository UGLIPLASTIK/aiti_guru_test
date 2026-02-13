import ProductsTable from '../features/products-table/ui/ProductTable';
import SearchBar from '../features/search-bar/ui/SearchBar';
import LoginForm from '../features/auth/LoginForm';
import { useAuthStore } from '../entities/auth/model/auth.store';
import { useUIStore } from './providers/store/ui.store';
import { useEffect } from 'react';
import AddProductForm from '../features/add-product/addProductForm';

function App() {
  const login = useAuthStore((s) => s.login);
  const { productAddModalIsOpen } = useUIStore();

  useEffect(() => {
    const data = localStorage.getItem('auth') || sessionStorage.getItem('auth');

    if (!data) return;

    const parsed = JSON.parse(data);

    login(parsed.user, parsed.token, true);
  }, [login]);

  const isAuth = useAuthStore((s) => s.isAuth);

  return (
    <main className="bg-bgcolor h-[100vh] pt-7 flex flex-col gap-7">
      {!isAuth ? (
        <LoginForm />
      ) : (
        <>
          <SearchBar />
          <ProductsTable />
          <AddProductForm isOpen={productAddModalIsOpen} />
        </>
      )}
    </main>
  );
}

export default App;
