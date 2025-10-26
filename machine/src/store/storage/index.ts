import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UpdateMachine {
  index: number;
  key: keyof ConfigMachine;
  value: unknown;
}

type AddMachine = Pick<ConfigMachine, 'name' | 'id'>

const initialState:StorageTypeMachine = []

const slice = createSlice({
  name: 'storage',
  initialState,
  reducers: {
    add(storage, {payload}: PayloadAction<AddMachine>) {
      storage.push({
        states: [],
        alphabet: [],
        rules: [],
        ...payload
      })
    },
    update(storage, {payload}:PayloadAction<UpdateMachine>) {
      const {index, key, value} = payload

      storage[index][key] = value
    },
    delete(storage, {payload: index}:PayloadAction<number>) {
      storage.splice(index, 1)
    }
  }
})

export default slice.reducer
export const storageActions = slice.actions
