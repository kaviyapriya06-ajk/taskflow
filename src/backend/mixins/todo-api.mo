import List "mo:core/List";
import Types "../types/todo";
import TodoLib "../lib/todo";

mixin (todos : List.List<Types.Todo>, counter : [var Nat]) {

  public func createTodo(req : Types.CreateTodoRequest) : async Types.Todo {
    let (todo, nextId) = TodoLib.create(todos, counter[0], req);
    counter[0] := nextId;
    todo;
  };

  public query func listTodos() : async [Types.Todo] {
    TodoLib.listAll(todos);
  };

  public query func getTodo(id : Types.TodoId) : async ?Types.Todo {
    TodoLib.getById(todos, id);
  };

  public func updateTodo(req : Types.UpdateTodoRequest) : async Bool {
    TodoLib.update(todos, req);
  };

  public func toggleTodo(id : Types.TodoId) : async Bool {
    TodoLib.toggleComplete(todos, id);
  };

  public func deleteTodo(id : Types.TodoId) : async Bool {
    TodoLib.deleteTodo(todos, id);
  };
};
