import List "mo:core/List";
import Types "types/todo";
import TodoMixin "mixins/todo-api";

actor {
  let todos = List.empty<Types.Todo>();
  let counter = [var 0 : Nat];

  include TodoMixin(todos, counter);
};
