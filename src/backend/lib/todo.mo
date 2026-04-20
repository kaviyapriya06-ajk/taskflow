import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/todo";

module {
  public type Todo = Types.Todo;
  public type TodoId = Types.TodoId;
  public type CreateTodoRequest = Types.CreateTodoRequest;
  public type UpdateTodoRequest = Types.UpdateTodoRequest;

  public func create(
    todos : List.List<Todo>,
    nextId : Nat,
    req : CreateTodoRequest,
  ) : (Todo, Nat) {
    let now = Time.now();
    let todo : Todo = {
      id = nextId;
      title = req.title;
      description = req.description;
      completed = false;
      createdAt = now;
      updatedAt = now;
    };
    todos.add(todo);
    (todo, nextId + 1);
  };

  public func listAll(todos : List.List<Todo>) : [Todo] {
    todos.toArray();
  };

  public func getById(todos : List.List<Todo>, id : TodoId) : ?Todo {
    todos.find(func(t) { t.id == id });
  };

  public func update(todos : List.List<Todo>, req : UpdateTodoRequest) : Bool {
    var found = false;
    todos.mapInPlace(
      func(todo) {
        if (todo.id == req.id) {
          found := true;
          { todo with title = req.title; description = req.description; updatedAt = Time.now() };
        } else {
          todo;
        };
      }
    );
    found;
  };

  public func toggleComplete(todos : List.List<Todo>, id : TodoId) : Bool {
    var found = false;
    todos.mapInPlace(
      func(todo) {
        if (todo.id == id) {
          found := true;
          { todo with completed = not todo.completed; updatedAt = Time.now() };
        } else {
          todo;
        };
      }
    );
    found;
  };

  public func deleteTodo(todos : List.List<Todo>, id : TodoId) : Bool {
    let sizeBefore = todos.size();
    let filtered = todos.filter(func(t) { t.id != id });
    todos.clear();
    todos.append(filtered);
    todos.size() < sizeBefore;
  };
};
