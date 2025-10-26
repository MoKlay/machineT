type ConfigMachine = {
  name: string;
  id: string;
  states: StateM[];
  alphabet: SymbolM[];
  rules: Rules;
  initState?: StateM;
  finalState?: StateM;
}

type StorageTypeMachine = ConfigMachine[]