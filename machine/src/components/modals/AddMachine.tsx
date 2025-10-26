import { Button, Flex, Form, Input, Modal, Space } from "antd";
import { useEffect, useState } from "react";

interface PropsModal {
  open: boolean;
  onConfirm?: (name: string, id: string) => void;
  onCancel?: () => void;
}

export default function AddMachine({ open, onCancel, onConfirm }: PropsModal) {
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      title="Добавление машины"
      footer={<></>}
    >
      <Form<Pick<ConfigMachine, "name" | "id">>
        onFinish={({ name, id }) => onConfirm && onConfirm(name, id)}
      >
        <Form.Item<Pick<ConfigMachine, "name" | "id">>
          name="name"
          label="Имя машины"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<Pick<ConfigMachine, "name" | "id">>
          name="id"
          label="Идентификатор"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item>
          <Flex justify="flex-end">
            <Space>
              <Button variant="solid" color="primary" htmlType="submit">
                Подтвердить
              </Button>
              <Button>Отменить</Button>
            </Space>
          </Flex>
        </Form.Item>
      </Form>
    </Modal>
  );
}
