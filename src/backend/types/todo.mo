module {
  public type TodoId = Nat;

  public type Todo = {
    id : TodoId;
    title : Text;
    description : ?Text;
    completed : Bool;
    createdAt : Int;
    updatedAt : Int;
  };

  public type CreateTodoRequest = {
    title : Text;
    description : ?Text;
  };

  public type UpdateTodoRequest = {
    id : TodoId;
    title : Text;
    description : ?Text;
  };
};
