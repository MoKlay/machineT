import { RobotOutlined, PlusOutlined } from "@ant-design/icons";
import { Layout, Flex, Button, Menu } from "antd";
import { ItemType, MenuItemType } from "antd/es/menu/interface";
import { useCallback, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import AddMachine from "../components/modals/AddMachine";
import { RootState } from "../store";
import { storageActions } from "../store/storage";

export default function Sider() {
  const [collapsible, setCollapse] = useState(false);

  const storage = useSelector<RootState, StorageTypeMachine>(
    (state) => state.storage
  );
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);

  const itemsMenuMachine = useMemo<ItemType<MenuItemType>[]>(
    () =>
      storage.map(
        (machine, index) =>
          ({
            key: index,
            label: machine.name,
            icon: <RobotOutlined />,
          } as ItemType<MenuItemType>)
      ),
    [storage]
  );

  const handleAddMachine = useCallback(
    (name: string, id: string) => {
      dispatch(storageActions.add({ name, id }));
      setModal(false);
    },
    [dispatch]
  );
  return (
    <>
      <AddMachine
        open={modal}
        onCancel={() => setModal(false)}
        onConfirm={handleAddMachine}
      />
      <Layout.Sider
        collapsible
        collapsed={collapsible}
        onCollapse={setCollapse}
      >
        <Flex vertical>
          <Flex
            justify={collapsible ? "center" : "start"}
            style={{ margin: 5 }}
          >
            <Flex vertical={collapsible} gap={5}>
              <Button
                color="cyan"
                variant="solid"
                shape="circle"
                icon={<PlusOutlined />}
                onClick={() => setModal(true)}
                className="rounded-full"
              />
            </Flex>
          </Flex>
          <Menu items={itemsMenuMachine} />
        </Flex>
      </Layout.Sider>
    </>
  );
}
