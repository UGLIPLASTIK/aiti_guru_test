import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  // useDisclosure,
  Checkbox,
  Input,
  Link,
  Divider,
  Form,
} from '@heroui/react';
import userIcon from '../../assets/UserIcon.svg';
import lockIcon from '../../assets/LockIcon.svg';
import Logo from '../../assets/Logo.png';
import CloseIcon from '../../icons/CloseIcon';
import HideIcon from '../../assets/HideIcon.svg';
import { useLoginMutation } from '../../entities/auth/model/use-login-mutation';
import { useAuthStore } from '../../entities/auth/model/auth.store';

function LoginForm({ isOpen = true }) {
  const { mutate, isPending, isError } = useLoginMutation();
  const { login } = useAuthStore();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const username = formData.get('login') as string;
    const password = formData.get('password') as string;
    const remember = formData.get('rememberme') === 'on';
    const expiresInMins = 30;

    mutate(
      { username, password, expiresInMins },
      {
        onSuccess: (data) => {
          console.log('USER', data);
          login(
            {
              id: data.id,
              username: data.username,
              email: data.email,
              firstName: data.firstName,
              lastName: data.lastName,
              image: data.image,
            },
            data.accessToken,
            remember,
          );
          localStorage.setItem('token', data.accessToken);
        },
      },
    );
  };

  return (
    <Modal
      hideCloseButton
      isOpen={isOpen}
      placement="top-center"
      className="w-[400px] outline-6 outline-white"
    >
      <ModalContent>
        <div
          style={{
            borderRadius: 'inherit',
          }}
          className="p-[1px] bg-gradient-to-b from-[var(--color-border)] to-white"
        >
          <div
            style={{
              borderRadius: 'inherit',
            }}
            className="bg-gradient-to-b from-[var(--color-bgcolor)] to-white p-3"
          >
            <ModalHeader className="flex flex-col gap-1 text-center items-center">
              <img className="w-11" src={Logo} alt="Logo" />
              <h1 className="text-3xl">Добро пожаловать!</h1>
              <div className="font-normal text-textgray text-base">
                Пожалуйста, авторизуйтесь
              </div>
              <div>{isError ? 'error' : isPending ? 'loading' : ''}</div>
            </ModalHeader>
            <ModalBody>
              <Form
                className="max-w-xs flex flex-col gap-4"
                onSubmit={handleSubmit}
              >
                <Input
                  isRequired
                  errorMessage="Это поле обязательно"
                  name="login"
                  type="text"
                  startContent={<img src={userIcon} alt="refresh" />}
                  endContent={
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      className="text-textgray cursor-pointer"
                    >
                      <CloseIcon />
                    </button>
                  }
                  label="Логин"
                  labelPlacement="outside-top"
                  variant="bordered"
                />

                <Input
                  isRequired
                  errorMessage="Please enter a valid email"
                  name="password"
                  startContent={<img src={lockIcon} alt="refresh" />}
                  endContent={
                    <button
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <img src={HideIcon} alt="" />
                    </button>
                  }
                  label="Пароль"
                  labelPlacement="outside-top"
                  type="password"
                  variant="bordered"
                />
                <div className="flex py-2 px-1 justify-between">
                  <Checkbox
                    name="rememberme"
                    classNames={{
                      label: 'text-small',
                    }}
                  >
                    Запомнить данные
                  </Checkbox>
                </div>
                <div className="flex flex-col w-full">
                  <Button type="submit" className="bg-btncolor text-white mb-3">
                    Войти
                  </Button>
                  <div className="flex justify-between ">
                    <Divider className="my-4 w-[43%]" />
                    <span className="text-textgray">или</span>
                    <Divider className="my-4 w-[43%]" />
                  </div>
                </div>
              </Form>
            </ModalBody>
            <ModalFooter className="flex flex-col">
              <div className="text-center text-textdarkgrey">
                {'Нет аккаунта? '}
                <Link href="#" size="sm" className="text-btncolor underline">
                  Создать
                </Link>
              </div>
            </ModalFooter>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
}

export default LoginForm;
