import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Form,
} from '@heroui/react';
import { useUIStore } from '../../app/providers/store/ui.store';
import type { Product } from '../products-table/types';
import toast, { Toaster } from 'react-hot-toast';

type Props = {
  isOpen: boolean;
};

export default function AddProductForm({ isOpen }: Props) {
  // const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const { toggleProductAddModal } = useUIStore();

  const inputs: Partial<keyof Product>[] = ['title', 'price', 'brand', 'sku'];

  return (
    <Modal isOpen={isOpen} placement="top-center" hideCloseButton>
      <ModalContent>
        <>
          <ModalHeader className="flex flex-col gap-1">
            Добавить товар
          </ModalHeader>
          <ModalBody>
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success('Товар успешно добавлен');
                e.currentTarget.reset();
              }}
            >
              {inputs.map((item) => (
                <Input
                  key={item}
                  label={item}
                  type="text"
                  variant="bordered"
                  required
                />
              ))}
              <div className="flex justify-end w-full gap-5 mt-5">
                <Button
                  color="danger"
                  variant="flat"
                  onPress={toggleProductAddModal}
                >
                  Отмена
                </Button>
                <Button color="primary" type="submit">
                  Добавить
                </Button>
              </div>
            </Form>
            <ModalFooter></ModalFooter>
          </ModalBody>
        </>
      </ModalContent>
      <Toaster position="top-right" />
    </Modal>
  );
}
