type StateM = number;
type SymbolM = string;
type DirectionM = "L" | "R" | "E";

enum TransitionKey {
  write,
  move,
  nextState
}

interface Transition {
  [TransitionKey.write]: Symbol;
  [TransitionKey.move]: Direction;
  [TransitionKey.nextState]: State;
}