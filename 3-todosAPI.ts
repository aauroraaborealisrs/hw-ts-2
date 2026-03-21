interface Todo {
  id: TodoId;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

interface User {
  id: UserId;
  name: string;
  email: string;
}

type Brand<T, B extends string> = T & { readonly _brand: B };

type TodoId = Brand<number, "TodoId">;
type UserId = Brand<number, "UserId">;

type ApiSuccess<T> = {
  status: "success";
  data: T;
};

type ApiError = {
  status: "error";
  message: string;
};

type ApiResult<T> = ApiSuccess<T> | ApiError;

function exhaustiveCheck(x: never): never {
  throw new Error("Unhandled api result");
}

function handleResult<T>(result: ApiResult<T>): T | string {
  switch (result.status) {
    case "success":
      return result.data;

    case "error":
      return result.message;

    default:
      return exhaustiveCheck(result);
  }
}

const PRIORITIES = ["low", "medium", "high", "critical"] as const;

type Priority = (typeof PRIORITIES)[number];

type PriorityColors = {
  [K in Priority]: string;
};

const PRIORITY_COLORS = {
  low: "#bdbbbb",
  medium: "#c5de25",
  high: "#ff9800",
  critical: "#e00f00",
} as const satisfies PriorityColors;

type TodoPreview = Pick<Todo, "id" | "title" | "completed">;
type TodoCreate = Omit<Todo, "id" | "createdAt">;
type ReadonlyTodo = Readonly<Todo>;

function apiRequest<T>(url: string): ApiResult<T> {
  if (url.length > 0) {
    return {
      status: "error",
      message: "Not implemented",
    };
  }

  return {
    status: "error",
    message: "Invalid url",
  };
}

function getTodos(): ApiResult<TodoPreview[]>;
function getTodos(id: TodoId): ApiResult<Todo>;

function getTodos(id?: TodoId): ApiResult<TodoPreview[] | Todo> {
  if (id === undefined) {
    return {
      status: "success",
      data: [
        {
          id: 3124234 as TodoId,
          title: "Small 1",
          completed: false,
        },
        {
          id: 3124235 as TodoId,
          title: "Small 2",
          completed: true,
        },
      ],
    };
  }

  return {
    status: "success",
    data: {
      id,
      title: "Full version",
      completed: true,
      priority: "low",
      createdAt: new Date(),
    },
  };
}

export {}

//тесты

// @ts-expect-error 
const notTodoId: TodoId = 1234 as UserId;


// @ts-expect-error
const incompletePriorityColors: Record<Priority, string> = {
  medium: "#c5de25",
  high: "#ff9800",
  critical: "#e00f00",
};

const lowPriority: "low" = PRIORITIES[0];

const sampleTodoId = 1234567 as TodoId;

// @ts-expect-error 
const notTodosType: ApiResult<Todo> = getTodos();

// @ts-expect-error 
const notTodoType: ApiResult<TodoPreview[]> = getTodos(sampleTodoId);

const listResponse = getTodos();
const singleResponse = getTodos(sampleTodoId);

if (listResponse.status === "success") {
  const firstItem = listResponse.data[0];

  const previewId: TodoId = firstItem.id;
  const previewTitle: string = firstItem.title;
  const previewCompleted: boolean = firstItem.completed;
  // @ts-expect-error 
  const previewPriority = firstItem.priority;
  // @ts-expect-error 
  const previewCreatedAt = firstItem.createdAt;
}

if (singleResponse.status === "success") {
  const fullTodo = singleResponse.data;

  const fullId: TodoId = fullTodo.id;
  const fullTitle: string = fullTodo.title;
  const fullCompleted: boolean = fullTodo.completed;
  const fullPriority = fullTodo.priority;
  const fullCreatedAt: Date = fullTodo.createdAt;
}

